import { LitElement } from 'lit';

/** Renders into the page itself, so ids in an example can be referenced from the components inside it. */
export class Example extends LitElement {
  protected override createRenderRoot() {
    this.style.display = 'block';
    return this;
  }
}
