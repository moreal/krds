import { onMounted, onUnmounted, type Ref } from 'vue';

type Contribution = { element: Ref<HTMLInputElement | undefined>; read: () => readonly File[] };
type Entry = [string, FormDataEntryValue];
type Splice = { index: number; count: number; name: string; values: readonly File[] };

function fileEntryPositions(entries: readonly Entry[]) {
    const positions = new Map<string, number[]>();
    entries.forEach(([name, value], index) => {
        if (typeof value === 'string') return;
        positions.set(name, [...positions.get(name) ?? [], index]);
    });
    return positions;
}

function ownedInputs(records: ReadonlySet<Contribution>) {
    return new Map(Array.from(records).flatMap(item => item.element.value ? [[item.element.value, item] as const] : []));
}

function contributionSplices(form: HTMLFormElement, positions: ReadonlyMap<string, readonly number[]>, owned: ReadonlyMap<HTMLInputElement, Contribution>) {
    const consumed = new Map<string, number>();
    const splices: Splice[] = [];
    for (const input of Array.from(form.elements)) {
        if (!(input instanceof HTMLInputElement) || input.type !== 'file' || !input.name || input.matches(':disabled')) continue;
        const entryCount = Math.max(1, input.files?.length ?? 0);
        const offset = consumed.get(input.name) ?? 0;
        const contribution = owned.get(input);
        const index = positions.get(input.name)?.[offset];
        if (contribution && index !== undefined) splices.push({ index, count: entryCount, name: input.name, values: contribution.read() });
        consumed.set(input.name, offset + entryCount);
    }
    return splices;
}

function applySplices(entries: readonly Entry[], splices: readonly Splice[]) {
    const result = [...entries];
    for (const splice of [...splices].sort((a, b) => b.index - a.index))
        result.splice(splice.index, splice.count, ...splice.values.map((value): Entry => [splice.name, value]));
    return result;
}

function replaceEntries(data: FormData, entries: readonly Entry[]) {
    for (const name of new Set(data.keys())) data.delete(name);
    for (const [name, value] of entries) data.append(name, value);
}

const documents = new WeakMap<Document, { records: Set<Contribution>; handle: (event: Event) => void }>();

export function useFileFormContribution(element: Ref<HTMLInputElement | undefined>, read: () => readonly File[]) {
    const record = { element, read };
    let owner: Document | undefined;
    onMounted(() => {
        owner = element.value?.ownerDocument;
        if (!owner) return;
        let state = documents.get(owner);
        if (!state) {
            const records = new Set<Contribution>();
            const handle = (event: Event) => {
                if (!(event.target instanceof HTMLFormElement)) return;
                const data = (event as FormDataEvent).formData;
                const entries = Array.from(data.entries());
                const splices = contributionSplices(event.target, fileEntryPositions(entries), ownedInputs(records));
                if (!splices.length) return;
                replaceEntries(data, applySplices(entries, splices));
            };
            state = { records, handle };
            documents.set(owner, state);
            owner.addEventListener('formdata', handle, true);
        }
        state.records.add(record);
    });
    onUnmounted(() => {
        if (!owner) return;
        const state = documents.get(owner);
        state?.records.delete(record);
        if (state && !state.records.size) {
            owner.removeEventListener('formdata', state.handle, true);
            documents.delete(owner);
        }
    });
}
