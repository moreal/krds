import { For, Show, createSignal, createUniqueId, flush } from 'solid-js';
import { formatFileSize, type FileUploadContract, type FileRecord, type FileValidationFailure } from '@unofficial-krds/contracts';
import { dynamic } from '@solidjs/web';
import { owned, keyedItems, resetField, validateConfiguration } from '../../internal/catalog';
export type FileUploadProps = FileUploadContract & {
    variant?: 'button' | 'dropzone';
    description?: string;
}
/** Explicit submit helpers append the committed set, never the ephemeral chooser list. */
export function appendCommittedFiles(data: FormData, name: string, files: readonly FileRecord[], disabled = false) { data.delete(name); if (!disabled)
    files.forEach(record => data.append(name, record.file, record.file.name)); return data; }
export function FileUpload(props: FileUploadProps) {
    const uid = createUniqueId();
    const stableFiles = keyedItems(() => props.files);
    let input!: HTMLInputElement;
    let root!: HTMLDivElement;
    let serial = 0;
    const [drag, setDrag] = createSignal(false);
    const [errors, setErrors] = createSignal<readonly FileValidationFailure[]>([]);
    let removing: {
        id: string;
        index: number;
    } | undefined;
    const validFiles = () => { const files = props.files; if (!Array.isArray(files) || new Set(files.map(file => file.id)).size !== files.length || files.some(record => !(record.file instanceof File)))
        throw new TypeError('FileUpload requires unique actual committed Files'); return files; };
    validateConfiguration(() => validFiles().map(file => file.id), ids => { if (removing && !ids.includes(removing.id)) {
        const index = removing.index;
        removing = undefined;
        queueMicrotask(() => { const buttons = root.querySelectorAll<HTMLButtonElement>('[data-krds-part="remove"]'); (buttons[Math.max(0, index - 1)] ?? buttons[index] ?? root.querySelector<HTMLButtonElement>('[data-krds-part="picker"]'))?.focus(); });
    } });
    resetField(() => root, () => { input.value = ''; setDrag(false); setErrors([]); });
    const select = (candidates: readonly File[], reason: 'picker' | 'drop') => { if (props.disabled || !candidates.length)
        return; const rejected: FileValidationFailure[] = []; const accepted: FileRecord[] = []; const reject = (file: File, code: FileValidationFailure['code'], message: string) => rejected.push({ file, code, message }); if (!props.multiple && candidates.length > 1)
        candidates.forEach(file => reject(file, 'max-files', '파일은 한 개만 등록할 수 있습니다.'));
    else
        for (const file of candidates) {
            if (props.files.some(record => record.file === file))
                continue;
            const filters = (props.accept ?? '').split(',').map(value => value.trim().toLowerCase()).filter(Boolean);
            const matches = !filters.length || filters.some(filter => filter.startsWith('.') ? file.name.toLowerCase().endsWith(filter) : filter.endsWith('/*') ? file.type.startsWith(filter.slice(0, -1)) : file.type === filter);
            if (!matches)
                reject(file, 'accept', '등록할 수 없는 파일 형식입니다.');
            else if (props.maxBytes !== undefined && file.size > props.maxBytes)
                reject(file, 'max-bytes', '등록 가능한 파일 용량을 초과하였습니다.');
            else if (props.multiple && props.maxFiles !== undefined && props.files.length + (props.storedFiles?.length ?? 0) + accepted.length >= props.maxFiles)
                reject(file, 'max-files', '등록 가능한 파일 개수를 초과하였습니다.');
            else
                accepted.push({ id: `${uid}-${++serial}`, file, status: 'staged' });
        } setErrors(rejected); flush(); if (rejected.length)
        props.onFilesRejected?.({ rejected }); if (accepted.length) {
        const value = props.multiple ? [...props.files, ...accepted] : accepted;
        props.onFilesChange({ value, reason, addedIds: accepted.map(record => record.id), removedIds: props.multiple ? [] : props.files.map(record => record.id) });
    } };
    const List = dynamic(() => props.multiple ? 'ul' : 'div'), Item = dynamic(() => props.multiple ? 'li' : 'p');
    return <div ref={root} {...owned('file-upload', 'root', props.disabled ? 'disabled' : drag() ? 'drag-over' : '')} data-krds-variant={props.variant ?? 'dropzone'} role="group" aria-labelledby={`${uid}-label`}><p id={`${uid}-label`} {...owned('file-upload', 'label')}>{props.label}</p><Show when={props.description}><p id={`${uid}-description`} {...owned('file-upload', 'description')}>{props.description}</p></Show><p id={`${uid}-help`} {...owned('file-upload', 'help')}>{`${props.accept ?? '모든 형식'}${props.maxBytes ? ` / 최대 ${formatFileSize(props.maxBytes)}` : ''}${props.maxFiles ? ` / 최대 ${props.maxFiles}개` : ''}`}</p><input ref={input} id={uid} {...owned('file-upload', 'file-input')} type="file" name={props.name} tabindex={-1} aria-hidden="true" multiple={props.multiple} accept={props.accept} disabled={props.disabled} onChange={event => { const files = Array.from(event.currentTarget.files ?? []); select(files, 'picker'); input.value = ''; }}/><button type="button" {...owned('file-upload', 'picker')} id={`${uid}-picker`} aria-describedby={`${props.description ? `${uid}-description ` : ''}${uid}-help${errors().length ? ` ${uid}-errors` : ''}`} disabled={props.disabled} onClick={() => input.click()}>파일선택</button><Show when={props.variant!=='button'}><div {...owned('file-upload', 'dropzone')} onDragOver={event => { event.preventDefault(); if (!props.disabled)
        setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={event => { event.preventDefault(); setDrag(false); select(Array.from(event.dataTransfer?.files ?? []), 'drop'); }}>첨부할 파일을 여기에 끌어다 놓거나, 파일 선택 버튼을 눌러 파일을 직접 선택해주세요.</div></Show><div data-krds-component="file-upload" data-krds-internal="file-list"><p {...owned('file-upload', 'count')}>{`${props.files.length + (props.storedFiles?.length ?? 0)}개${props.maxFiles ? ` / ${props.maxFiles}개` : ''}`}</p><List {...owned('file-upload', 'list')}><For each={stableFiles()}>{(record, index) => <Item {...owned('file-upload', 'item', record.status)}><span id={`${record.id}-name`} {...owned('file-upload', 'filename')}>{record.file.name}</span><span {...owned('file-upload', 'size')}>{formatFileSize(record.file.size)}</span><span {...owned('file-upload', 'status')}>{({ staged: '선택됨', uploading: '업로드 중', success: '업로드 완료', error: '오류' })[record.status]}</span><Show when={record.status === 'uploading'}><progress {...owned('file-upload', 'progress')} max="100" value={record.progress} aria-valuemin="0" aria-valuemax="100" aria-valuenow={record.progress} aria-label={`${record.file.name} 진행률`}/></Show><Show when={record.error}><span {...owned('file-upload', 'error')}>{record.error}</span></Show><button type="button" {...owned('file-upload', 'remove')} aria-label={`${record.file.name} 삭제`} aria-describedby={`${record.id}-name`} disabled={props.disabled} onClick={() => { removing = { id: record.id, index: index() }; props.onFilesChange({ value: props.files.filter(file => file.id !== record.id), reason: 'remove', addedIds: [], removedIds: [record.id] }); }}>삭제</button></Item>}</For><For each={props.storedFiles}>{file => <Item {...owned('file-upload', 'item', 'success')}><span {...owned('file-upload', 'filename')}>{file.name}</span><span {...owned('file-upload', 'size')}>{formatFileSize(file.size)}</span><Show when={file.downloadHref}><a {...owned('file-upload', 'download')} href={file.downloadHref} download={file.name} aria-label={`${file.name} 다운로드`}>다운로드</a></Show><Show when={file.viewHref}><a {...owned('file-upload', 'view')} href={file.viewHref} target="_blank" rel="noopener noreferrer" aria-label={`${file.name} 바로보기 (새 창 열림)`}>바로보기</a></Show></Item>}</For></List><Show when={props.multiple && props.files.length}><button type="button" {...owned('file-upload', 'remove-all')} disabled={props.disabled} onClick={() => { removing = { id: props.files[0]!.id, index: 0 }; props.onFilesChange({ value: [], reason: 'remove-all', addedIds: [], removedIds: props.files.map(file => file.id) }); }}>전체 파일 삭제</button></Show></div><Show when={errors().length}><div id={`${uid}-errors`}><For each={errors()}>{error => <p role="alert" {...owned('file-upload', 'error')}>{error.file.name}: {error.message}</p>}</For></div></Show></div>;
}
