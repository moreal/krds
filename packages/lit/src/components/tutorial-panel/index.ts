import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import type { TutorialPanelContract, TutorialStopDetails } from '@unofficial-krds/contracts';
import { KrdsElement, ValueState, unique } from '../base.js';
import { target } from '../catalog-support.js';
import { SurfaceController, restoreModalAware } from '../../controllers/surface-controller.js';
export class TutorialPanel extends KrdsElement {
    static override properties = { open: { type: Boolean }, defaultOpen: { type: Boolean, attribute: 'default-open' }, tasks: { attribute: false }, activeTaskId: { attribute: false }, activeStepId: { attribute: false }, running: { type: Boolean }, defaultRunning: { type: Boolean, attribute: 'default-running' }, activePanel: { type: String }, defaultActivePanel: { type: String, attribute: 'default-active-panel' }, startActionId: { type: String, attribute: 'start-action-id' }, fallbackFocusId: { type: String, attribute: 'fallback-focus-id' }, narrow: { state: true }, coordinatedStop: { type: Boolean } };
    declare open: boolean | undefined;
    declare defaultOpen: boolean | undefined;
    declare tasks: TutorialPanelContract['tasks'];
    declare activeTaskId: string | null;
    declare activeStepId: string | null;
    declare running: boolean | undefined;
    declare defaultRunning: boolean | undefined;
    declare activePanel: 'help' | 'tutorial' | undefined;
    declare defaultActivePanel: 'help' | 'tutorial' | undefined;
    declare startActionId: string;
    declare fallbackFocusId: string;
    declare private narrow: boolean; declare coordinatedStop: boolean;
    private openState = new ValueState<boolean>();
    private runningState = new ValueState<boolean>();
    private panelState = new ValueState<'help' | 'tutorial'>();
    private media?: MediaQueryList;
    private observer?: MutationObserver;
    private stopPending = false;
    private exposurePending = false;
    private observedTarget = '';
    private pendingStart: {
        taskId: string;
        stepId: string;
    } | null = null;
    readonly surface = new SurfaceController(this, { open: () => this.committedOpen, modal: () => this.narrow, onClose: () => this.show(false), preferredReturn: () => this.renderRoot.querySelector('[part="opener"]'), fallback: () => target(this, this.fallbackFocusId), suppressEntryFocus: () => this.exposurePending || this.coordinatedStop, surface: () => this.renderRoot.querySelector('[part="root"]') });
    constructor() { super(); this.tasks = []; this.activeTaskId = null; this.activeStepId = null; this.startActionId = ''; this.fallbackFocusId = ''; this.narrow = false; this.coordinatedStop = false; }
    /** KRDS component_08_02 L964-965: a narrow screen starts with only the opener; a wide screen (and server markup) starts open. */
    get committedOpen() { return this.openState.read(this.open, this.defaultOpen, () => !(this.media?.matches ?? false)); }
    get committedRunning() { return this.runningState.read(this.running, this.defaultRunning, () => false); }
    get committedPanel() { return this.panelState.read(this.activePanel, this.defaultActivePanel, () => 'tutorial'); }
    private resize = () => { this.narrow = this.media?.matches ?? false; };
    private route = () => this.stop('route-change');
    override connectedCallback() { super.connectedCallback(); this.media = this.ownerDocument.defaultView!.matchMedia('(max-width: 47.99rem)'); this.resize(); this.media.addEventListener('change', this.resize); this.ownerDocument.defaultView!.addEventListener('popstate', this.route); this.observer = new MutationObserver(() => { if (this.committedRunning && this.observedTarget && !target(this, this.observedTarget))
        this.requestUpdate(); }); this.observer.observe(this.getRootNode(), { childList: true, subtree: true }); }
    override disconnectedCallback() { this.observer?.disconnect(); this.media?.removeEventListener('change', this.resize); this.ownerDocument.defaultView?.removeEventListener('popstate', this.route); super.disconnectedCallback(); }
    private stopDetails(reason: TutorialStopDetails['reason']): TutorialStopDetails { return { reason, running: false, returnTo: { panel: 'tutorial', open: true, startActionId: this.startActionId } }; }
    private show(open: boolean) { if (open === this.committedOpen)
        return; this.openState.set(open); this.emit('open-change', { open }); this.requestUpdate(); }
    private selectPanel(value: 'help' | 'tutorial') { if (value === this.committedPanel)
        return; this.panelState.set(value); this.emit('active-panel-change', { value }); this.requestUpdate(); }
    start(taskId = this.availableTask?.id, stepId?: string) { if (this.committedRunning)
        return; const task = this.tasks.find(task => task.id === taskId); if (!task?.steps.length)
        return; const step = task.steps.find(step => step.id === (stepId ?? (task.id === this.activeTaskId ? this.activeStepId : null))) ?? task.steps[0]; if (!step)
        return; this.pendingStart = { taskId: task.id, stepId: step.id }; this.runningState.set(true); this.emit('start', this.pendingStart); this.requestUpdate(); }
    stop(reason: TutorialStopDetails['reason'] = 'stop') { if (!this.committedRunning || this.stopPending)
        return; this.stopPending = true; this.runningState.set(false); this.emit('stop', this.stopDetails(reason)); this.requestUpdate(); }
    override updated() { if (this.pendingStart && this.committedRunning && this.activeTaskId === this.pendingStart.taskId && this.activeStepId === this.pendingStart.stepId) {
        this.pendingStart = null;
    } const step = this.tasks.find(task => task.id === this.activeTaskId)?.steps.find(step => step.id === this.activeStepId); this.observedTarget = step?.targetId ?? ''; if (this.stopPending) {
        this.stopPending = false;
        if (!this.committedRunning) {
            if (this.coordinatedStop) { this.emit('return-request', { panel: 'tutorial', open: true, startActionId: this.startActionId }); return; }
            this.selectPanel('tutorial');
            this.show(true);
            this.exposurePending = true;
            this.requestUpdate();
            return;
        }
    } if (this.exposurePending && !this.committedRunning) {
        this.exposurePending = false;
        const start = this.renderRoot.querySelector<HTMLElement>(`#${CSS.escape(this.startActionId)}`) ?? target(this, this.startActionId);
        restoreModalAware(this, [start, target(this, this.fallbackFocusId), this.renderRoot.querySelector<HTMLElement>('[part="root"]')]);
    } }
    private get availableTask() { return this.tasks.find(task => task.id === this.activeTaskId && task.steps.length > 0) ?? this.tasks.find(task => task.steps.length > 0); }
    private toggleTask(id: string) { this.emit('task-change', { id: this.activeTaskId === id ? null : id }); }
    override render() { unique(this.tasks.map(task => task.id)); if (!this.startActionId || !['help', 'tutorial'].includes(this.committedPanel))
        throw new TypeError('Tutorial needs start action and panel');
        // Task view (frozen component_08_02 body state b) replaces the overview only when the host has committed a task and one of its steps.
        const viewTask = this.activeStepId != null ? this.tasks.find(task => task.id === this.activeTaskId) : undefined; const visibleTasks = viewTask ? [viewTask] : this.tasks; const state = `${this.committedOpen ? 'open' : 'closed'} ${this.committedRunning ? 'running' : 'idle'}`;
        const content = html`<div data-krds-component="tutorial-panel" data-krds-part="header" data-krds-state="" part="header"><h2 id="title" data-krds-component="tutorial-panel" data-krds-part="title" data-krds-state="" part="title">따라하기</h2><button data-krds-component="tutorial-panel" data-krds-part="close" data-krds-state="" part="close" type="button" @click=${() => this.show(false)}>도움말 접어두기</button></div><div data-krds-component="tutorial-panel" data-krds-part="tabs" data-krds-state="" part="tabs" role="tablist" aria-label="지원 패널"><button id="help-tab" data-krds-component="tutorial-panel" data-krds-part="tab" data-krds-state=${this.committedPanel === 'help' ? 'selected' : ''} part="tab" type="button" role="tab" aria-selected=${this.committedPanel === 'help'} aria-controls="help" @click=${() => this.selectPanel('help')}>도움</button><button id="tutorial-tab" data-krds-component="tutorial-panel" data-krds-part="tab" data-krds-state=${this.committedPanel === 'tutorial' ? 'selected' : ''} part="tab" type="button" role="tab" aria-selected=${this.committedPanel === 'tutorial'} aria-controls="tasks" @click=${() => this.selectPanel('tutorial')}>따라하기</button></div><section id="help" role="tabpanel" aria-labelledby="help-tab" ?hidden=${this.committedPanel !== 'help'}><slot name="help"><p>도움말을 확인하세요.</p></slot></section><section id="tasks" role="tabpanel" aria-labelledby="tutorial-tab" ?hidden=${this.committedPanel !== 'tutorial'}><button id=${this.startActionId} data-krds-component="tutorial-panel" data-krds-part="start" data-krds-state="" part="start" type="button" ?disabled=${this.committedRunning || !this.availableTask} @click=${() => this.start()}>따라하기 시작</button>${viewTask ? html`<button data-krds-component="tutorial-panel" data-krds-part="back" data-krds-state="" part="back" type="button" @click=${() => this.emit('task-change', { id: null })}>이전으로 돌아가기</button>` : ''}<ul data-krds-component="tutorial-panel" data-krds-part="task-list" data-krds-state="" part="task-list">${visibleTasks.map(item => html `<li data-krds-component="tutorial-panel" data-krds-part="task" data-krds-state="" part="task"><details ?open=${this.activeTaskId === item.id}><summary id=${`toggle-${item.id}`} data-krds-component="tutorial-panel" data-krds-part="task-toggle" data-krds-state="" part="task-toggle" @click=${(event: Event) => { event.preventDefault(); this.toggleTask(item.id); }}>${item.title}</summary><ol id=${`steps-${item.id}`} data-krds-component="tutorial-panel" data-krds-part="step-list" data-krds-state="" part="step-list">${item.steps.map(step => html `<li data-krds-state=${step.id === this.activeStepId ? 'active-step' : ''}><button data-krds-component="tutorial-panel" data-krds-part="step" data-krds-state=${step.id === this.activeStepId ? 'current' : ''} part="step" aria-current=${ifDefined(step.id === this.activeStepId ? 'step' : undefined)} type="button" @click=${() => { if (step.id !== this.activeStepId) this.emit('step-change', { id: step.id }); }}>${step.title}</button><p>${step.instruction}</p></li>`)}</ol></details></li>`)}</ul></section>${this.narrow ? html`<slot name="tour-targets"></slot>` : ''}${this.committedRunning ? html`<button data-krds-component="tutorial-panel" data-krds-part="stop" data-krds-state="" part="stop" type="button" @click=${() => this.stop()}>그만 따라하기</button>` : ''}`;
        const panel = this.narrow
            ? html`<dialog id="tutorial" data-krds-component="tutorial-panel" data-krds-part="root" data-krds-state=${state} data-krds-layout="narrow-modal" part="root" aria-labelledby="title" tabindex="-1">${content}</dialog>`
            : html`<aside id="tutorial" data-krds-component="tutorial-panel" data-krds-part="root" data-krds-state=${state} data-krds-layout="desktop" part="root" aria-labelledby="title" tabindex="-1" ?hidden=${!this.committedOpen}>${content}</aside>`;
        return html`<button data-krds-component="tutorial-panel" data-krds-part="opener" data-krds-state="" part="opener" type="button" aria-expanded=${this.committedOpen} @click=${() => this.show(!this.committedOpen)}>도움말</button>${panel}${!this.narrow ? html`<slot name="tour-targets"></slot>` : ''}`; }
}
