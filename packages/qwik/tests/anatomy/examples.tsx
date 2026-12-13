import { component$, noSerialize, useSignal } from '@builder.io/qwik';
import { FileUpload } from '../../src/components/file-upload';
import { TutorialPanel } from '../../src/components/tutorial-panel';
import { BottomSheet } from '../../src/components/bottom-sheet';
import { Modal } from '../../src/components/modal';
import { BackButton } from '../../src/components/back-button';
import { CoachMark, CoachMarkOutlet } from '../../src/components/coach-mark';

const tasks = [{ id: 'apply', title: '예제 신청하기', steps: [{ id: 'one', title: '이름 입력', targetId: 'applicant-name', instruction: '이름을 입력하세요' }, { id: 'two', title: '신청 저장', targetId: 'save-application', instruction: '저장하세요' }] }];
export const FileUploadAnatomy = component$(() => <FileUpload label="첨부 서류" name="documents" files={[]} accept=".txt" onFilesChange$={() => {}}/>);
const fileRecord = (id: string, extra: { status: 'staged' | 'error'; error?: string }) => ({ id, file: noSerialize(new File([id], `${id}.txt`, { type: 'text/plain' }))!, ...extra });
export const FileUploadSingleRecordAnatomy = component$(() => <FileUpload label="첨부 서류" name="one" files={[fileRecord('a', { status: 'error', error: '전송 실패' })]} onFilesChange$={() => {}}/>);
export const FileUploadPickedAnatomy = component$(() => {
  const files = useSignal<{ id: string; file: File; status: 'staged' }[]>([]);
  return <FileUpload label="첨부 서류" name="picked" files={files.value} onFilesChange$={detail => { files.value = detail.value as typeof files.value; }}/>;
});
export const FileUploadMultipleRecordsAnatomy = component$(() => <FileUpload label="첨부 서류" name="many" multiple files={[fileRecord('a', { status: 'staged' }), fileRecord('b', { status: 'staged' })]} onFilesChange$={() => {}}/>);
export const TutorialPanelAnatomy = component$(() => <TutorialPanel tasks={tasks} activeTaskId="apply" activeStepId="two" defaultRunning={false} defaultOpen={true} defaultActivePanel="tutorial" startActionId="tutorial-start"/>);
const multiTasks = [...tasks, { id: 'review', title: '신청 내역 확인', steps: [{ id: 'open', title: '내역 열기', targetId: 'history', instruction: '내역을 여세요' }] }];
export const TutorialOverviewAnatomy = component$(() => <TutorialPanel tasks={multiTasks} activeTaskId={null} activeStepId={null} defaultRunning={false} defaultOpen={true} defaultActivePanel="tutorial" startActionId="overview-start"/>);
export const TutorialNoStepAnatomy = component$(() => <TutorialPanel tasks={multiTasks} activeTaskId="apply" activeStepId={null} defaultRunning={false} defaultOpen={true} defaultActivePanel="tutorial" startActionId="task-start"/>);
export const TutorialTaskViewAnatomy = component$(() => {
  const task = useSignal<string | null>('apply'), step = useSignal<string | null>('two'), log = useSignal<string[]>([]);
  return <><output id="task-changes">{log.value.join(',')}</output><TutorialPanel tasks={multiTasks} activeTaskId={task.value} activeStepId={step.value} defaultRunning={false} defaultOpen={true} defaultActivePanel="tutorial" startActionId="task-start" onTaskChange$={detail => { log.value = [...log.value, String(detail.id)]; step.value = null; task.value = detail.id; }}/></>;
});

export const BottomSheetStackingAnatomy = component$(() => <BottomSheet title="지역 선택" description="한 곳을 고르세요" defaultOpen={true} actions={<button type="button">적용</button>}><fieldset><legend>지역</legend>{['서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종'].map(region => <label key={region} style={{ display: 'block' }}><input type="radio" name="region" value={region}/>{region}</label>)}</fieldset></BottomSheet>);
export const BottomSheetNestedModalAnatomy = component$(() => <BottomSheet title="지역 선택" defaultOpen={true}><Modal title="정말 닫을까요?" titleId="inner-title" description="선택이 사라집니다" descriptionId="inner-description" defaultOpen={true}><p>내부</p></Modal></BottomSheet>);
export const BottomSheetNestedDismissAnatomy = component$(() => {
  const log = useSignal<string[]>([]), cancels = useSignal(0);
  return <><output id="sheet-requests">{`${log.value.join(',')}|${cancels.value}`}</output><BottomSheet title="지역 선택" defaultOpen={true} dismissOnOutside={true} onOpenChange$={detail => { log.value = [...log.value, detail.reason]; }} onCancel$={() => { cancels.value++; }}><Modal title="정말 닫을까요?" titleId="inner-title" defaultOpen={true} closeOnOutsideClick={true}><button type="button">내부 동작</button></Modal></BottomSheet></>;
});
export const BackButtonDirtyFallbackAnatomy = component$(() => {
  const log = useSignal<string[]>([]);
  return <><output id="back-log">{log.value.join(',')}</output><BackButton canGoBack={false} fallbackHref="/left.html" dirty={true} requestConfirmation$={() => { log.value = [...log.value, 'asked']; return false; }} onBackRequest$={detail => { log.value = [...log.value, detail.reason]; }}/></>;
});
export const BackButtonHostAnswersAnatomy = component$(() => {
  const log = useSignal<string[]>([]), calls = useSignal(0);
  return <><output id="back-log">{log.value.join(',')}</output><BackButton canGoBack={true} dirty={true} requestConfirmation$={() => { const call = calls.value++; log.value = [...log.value, 'asked']; if (call === 0) return Promise.reject(new Error('host failed')); if (call === 1) throw new Error('host failed'); return [false, 'yes' as unknown as boolean, true][call - 2]; }} onBackRequest$={detail => { log.value = [...log.value, detail.reason]; }}/></>;
});
export const CoachMarkHostAnswersAnatomy = component$(() => {
  const log = useSignal<string[]>([]), calls = useSignal(0);
  return <><output id="coach-log">{log.value.join(',')}</output>
    <CoachMark defaultOpen={true} defaultStepId="one" startActionId="coach-start" steps={[{ id: 'one', title: '첫 단계', targetId: 'coach-target', instruction: '저장하세요', requiresAction: true }, { id: 'two', title: '둘째 단계', targetId: 'coach-target', instruction: '끝' }]} boundaries={[{ targetId: 'coach-target', insertionBoundaryId: 'coach-target-after' }]}
      onTargetAction$={() => { const call = calls.value++; log.value = [...log.value, 'asked']; if (call === 0) return Promise.reject(new Error('host failed')); if (call === 1) throw new Error('host failed'); return [false, 'yes' as unknown as boolean, true][call - 2]; }} onStepChange$={detail => { log.value = [...log.value, `${detail.id}:${detail.reason}`]; }}>
      <button id="coach-target" type="button">저장</button><div id="coach-target-after"><CoachMarkOutlet targetId="coach-target"/></div>
    </CoachMark><button id="coach-start" type="button">시작</button></>;
});
export const BackButtonDirtyFallbackBuiltInAnatomy = component$(() => {
  const log = useSignal<string[]>([]);
  return <><output id="back-log">{log.value.join(',')}</output><BackButton canGoBack={false} fallbackHref="/left.html" dirty={true} onBackRequest$={detail => { log.value = [...log.value, detail.reason]; }}/></>;
});
