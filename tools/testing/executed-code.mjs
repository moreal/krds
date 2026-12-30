import ts from 'typescript';

const pureCallComments=/[@#]__PURE__\s*\*\/\s*$/;
const collections=new Set(['Set','Map','WeakMap','WeakSet']);
const objectReaders=new Set(['freeze','keys','entries','values','fromEntries']);
const logicalOperators=new Set([ts.SyntaxKind.AmpersandAmpersandToken,ts.SyntaxKind.BarBarToken,ts.SyntaxKind.QuestionQuestionToken]);
const isAssignment=kind=>kind>=ts.SyntaxKind.FirstAssignment&&kind<=ts.SyntaxKind.LastAssignment;

function createPurity(source) {
  const calledAsPure=node=>pureCallComments.test(source.slice(Math.max(0,node.getStart()-20),node.getStart()));
  const pureMember=member=>{
    if(member.name&&ts.isComputedPropertyName(member.name))return false;
    if(ts.isClassStaticBlockDeclaration(member))return false;
    if(!ts.isPropertyDeclaration(member))return true;
    return !member.modifiers?.some(modifier=>modifier.kind===ts.SyntaxKind.StaticKeyword)||pure(member.initializer);
  };
  const pureProperty=property=>{
    if(ts.isSpreadAssignment(property))return pure(property.expression);
    if(property.name&&ts.isComputedPropertyName(property.name)&&!pure(property.name.expression))return false;
    return !ts.isPropertyAssignment(property)||pure(property.initializer);
  };
  function pure(node) {
    if(!node||ts.isIdentifier(node)||ts.isLiteralExpression(node)||ts.isArrowFunction(node)||ts.isFunctionExpression(node)||ts.isOmittedExpression(node))return true;
    if([ts.SyntaxKind.TrueKeyword,ts.SyntaxKind.FalseKeyword,ts.SyntaxKind.NullKeyword].includes(node.kind))return true;
    if(ts.isTemplateExpression(node))return node.templateSpans.every(span=>pure(span.expression));
    if(ts.isArrayLiteralExpression(node))return node.elements.every(pure);
    if(ts.isObjectLiteralExpression(node))return node.properties.every(pureProperty);
    if(ts.isParenthesizedExpression(node)||ts.isVoidExpression(node)||ts.isTypeOfExpression(node))return pure(node.expression);
    if(ts.isPrefixUnaryExpression(node))return ![ts.SyntaxKind.PlusPlusToken,ts.SyntaxKind.MinusMinusToken].includes(node.operator)&&pure(node.operand);
    if(ts.isBinaryExpression(node))return !isAssignment(node.operatorToken.kind)&&pure(node.left)&&pure(node.right);
    if(ts.isConditionalExpression(node))return pure(node.condition)&&pure(node.whenTrue)&&pure(node.whenFalse);
    if(ts.isClassLike(node))return !node.heritageClauses?.some(clause=>clause.types.some(type=>!pure(type.expression)))&&node.members.every(pureMember);
    if(ts.isCallExpression(node)||ts.isNewExpression(node)) {
      const callee=node.expression;
      const known=calledAsPure(node)
        ||ts.isNewExpression(node)&&ts.isIdentifier(callee)&&collections.has(callee.text)
        ||ts.isPropertyAccessExpression(callee)&&ts.isIdentifier(callee.expression)&&callee.expression.text==='Object'&&objectReaders.has(callee.name.text);
      return known&&(node.arguments??[]).every(pure);
    }
    return false;
  }
  return pure;
}

function openSource(source) {
  const fileName='/app.js';
  const file=ts.createSourceFile(fileName,source,ts.ScriptTarget.ESNext,true,ts.ScriptKind.JS);
  if(file.parseDiagnostics.length)throw new Error(`The app script does not parse: ${ts.flattenDiagnosticMessageText(file.parseDiagnostics[0].messageText,' ')}`);
  const host={
    getSourceFile:name=>name===fileName?file:undefined,getDefaultLibFileName:()=>'/lib.d.ts',writeFile(){},getCurrentDirectory:()=>'/',
    getCanonicalFileName:name=>name,useCaseSensitiveFileNames:()=>true,getNewLine:()=>'\n',fileExists:name=>name===fileName,readFile:()=>undefined,
  };
  const checker=ts.createProgram({rootNames:[fileName],options:{allowJs:true,noLib:true,noResolve:true,types:[],target:ts.ScriptTarget.ESNext,module:ts.ModuleKind.ESNext},host}).getTypeChecker();
  return {file,checker};
}

function isPropertyName(node) {
  const {parent}=node;
  if(ts.isPropertyAccessExpression(parent)||ts.isMetaProperty(parent))return parent.name===node;
  if(ts.isPropertyAssignment(parent)||ts.isMethodDeclaration(parent)||ts.isAccessor(parent)||ts.isPropertyDeclaration(parent))return parent.name===node;
  if(ts.isBindingElement(parent)||ts.isImportSpecifier(parent))return parent.propertyName===node;
  if(ts.isExportSpecifier(parent))return Boolean(parent.propertyName)&&parent.name===node;
  return ts.isLabeledStatement(parent)||ts.isBreakOrContinueStatement(parent);
}

function skippableParts(node) {
  if(ts.isFunctionLike(node))return [node.body];
  if(ts.isIfStatement(node))return [node.thenStatement,node.elseStatement];
  if(ts.isConditionalExpression(node))return [node.whenTrue,node.whenFalse];
  if(ts.isBinaryExpression(node)&&logicalOperators.has(node.operatorToken.kind))return [node.right];
  if(ts.isCaseOrDefaultClause(node)||ts.isBlock(node))return node.statements;
  if(ts.isCatchClause(node))return [node.block];
  return [];
}

export function analyzeApp(source) {
  const {file,checker}=openSource(source);
  const pure=createPurity(source);
  const topLevel=file.locals??new Map();
  const units=[];
  const addUnit=(node,isPure)=>units.push({node,start:node.getStart(),end:node.end,pure:isPure});
  for(const statement of file.statements) {
    if(ts.isVariableStatement(statement))for(const declaration of statement.declarationList.declarations)addUnit(declaration,ts.isIdentifier(declaration.name)&&pure(declaration.initializer));
    else addUnit(statement,ts.isFunctionDeclaration(statement)||ts.isEmptyStatement(statement)||ts.isClassDeclaration(statement)&&pure(statement));
  }
  function refersToTopLevel(identifier) {
    if(!topLevel.has(identifier.text)||isPropertyName(identifier))return false;
    const symbol=ts.isShorthandPropertyAssignment(identifier.parent)?checker.getShorthandAssignmentValueSymbol(identifier.parent):checker.getSymbolAtLocation(identifier);
    return !symbol||symbol===topLevel.get(identifier.text);
  }
  function split(unit) {
    const parts=[];
    const skippable=new Set();
    (function visit(node) {
      for(const part of skippableParts(node))if(part)skippable.add(part);
      if(node!==unit.node&&skippable.has(node)) {
        const part={node,start:node.getStart(),end:node.end};
        split(part);
        parts.push({start:part.start,end:part.end,part});
      } else if(ts.isIdentifier(node)) {
        if(refersToTopLevel(node))parts.push({start:node.getStart(),end:node.end,name:node.text});
      } else ts.forEachChild(node,visit);
    })(unit.node);
    unit.parts=parts;
    unit.text=[];
    let position=unit.start;
    for(const part of parts){unit.text.push(source.slice(position,part.start));position=part.end;}
    unit.text.push(source.slice(position,unit.end));
    delete unit.node;
  }
  const declaringUnits=new Map();
  for(const [name,symbol] of topLevel)declaringUnits.set(name,units.filter(unit=>symbol.declarations?.some(({pos,end})=>pos<unit.end&&end>unit.start)));
  for(const unit of units)split(unit);
  return {declaringUnits,entryPoints:units.filter(unit=>!unit.pure)};
}

export function executedParts(recordings) {
  const nested=recordings.map(recording=>{
    const ranges=recording.toSorted((a,b)=>a[0]-b[0]||b[1]-a[1]);
    const parents=[];const open=[];
    ranges.forEach(([start],index)=>{
      while(open.length&&ranges[open.at(-1)][1]<=start)open.pop();
      parents.push(open.at(-1)??-1);
      open.push(index);
    });
    return {ranges,parents};
  });
  return ({start,end})=>nested.some(({ranges,parents})=>{
    let low=0,high=ranges.length;
    while(low<high){const middle=(low+high)>>1;if(ranges[middle][0]<=start)low=middle+1;else high=middle;}
    let index=low-1;
    while(index>=0&&ranges[index][1]<end)index=parents[index];
    return index<0||ranges[index][2]>0;
  });
}

const excerpt=unit=>unit.text.join('…').replace(/\s+/g,' ').slice(0,160);

export function findExecutedChange(before,after,wasExecuted) {
  if(before.entryPoints.length!==after.entryPoints.length)return 'The app runs a different number of start-up statements';
  const pending=before.entryPoints.map((unit,index)=>[unit,after.entryPoints[index]]);
  const visited=new Set();const newNames=new Map();const oldNames=new Map();
  while(pending.length) {
    const [previous,current]=pending.pop();
    if(visited.has(previous))continue;
    visited.add(previous);
    if(previous.parts.length!==current.parts.length||previous.text.some((text,index)=>text!==current.text[index]))return excerpt(previous);
    for(const [index,old] of previous.parts.entries()) {
      const now=current.parts[index];
      if(Boolean(old.part)!==Boolean(now.part))return excerpt(previous);
      if(old.part){if(wasExecuted(old.part))pending.push([old.part,now.part]);continue;}
      if(newNames.has(old.name)?newNames.get(old.name)!==now.name:oldNames.has(now.name))return excerpt(previous);
      if(newNames.has(old.name))continue;
      newNames.set(old.name,now.name);oldNames.set(now.name,old.name);
      const declaredBefore=before.declaringUnits.get(old.name),declaredNow=after.declaringUnits.get(now.name);
      if(declaredBefore.length!==declaredNow.length)return excerpt(previous);
      declaredBefore.forEach((unit,position)=>pending.push([unit,declaredNow[position]]));
    }
  }
  return null;
}
