import { html } from 'lit';
import type { FileUpload } from '@unofficial-krds/lit';
import { Example } from './Example';

export class FileUploadExample extends Example {
  static override properties = { files: { state: true } };
  declare files: FileUpload['files'];

  constructor() {
    super();
    this.files = [];
  }

  override render() {
    return html`
      <krds-file-upload
        label="첨부 서류"
        name="documents"
        multiple
        accept=".txt,.pdf"
        .maxFiles=${3}
        .maxBytes=${1048576}
        .files=${this.files}
        @files-change=${(event: CustomEvent<{ value: FileUpload['files'] }>) => { this.files = event.detail.value; }}
      ></krds-file-upload>
      <p role="status">${`선택한 파일: ${this.files.map(({ file }) => file.name).join(', ') || '없음'}`}</p>
    `;
  }
}
