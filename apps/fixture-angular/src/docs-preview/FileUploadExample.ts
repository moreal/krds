import { Component, signal } from '@angular/core';
import type { FileRecord } from '@unofficial-krds/angular';
import { FileUpload } from '@unofficial-krds/angular/file-upload';

@Component({
  selector: 'docs-file-upload-example',
  standalone: true,
  imports: [FileUpload],
  template: ` <krds-file-upload
      label="첨부 서류"
      name="documents"
      multiple
      accept=".txt,.pdf"
      [maxFiles]="3"
      [maxBytes]="1048576"
      [files]="files()"
      [storedFiles]="storedFiles"
      (filesChange)="files.set($event.value)"
    />
    <p role="status">선택한 파일: {{ names() }}</p>`,
})
export class FileUploadExample {
  readonly storedFiles = [
    {
      id: 'stored',
      name: '주민등록등본.pdf',
      size: 17408,
      downloadHref: '#local-download',
      viewHref: '#local-view',
    },
  ];
  readonly files = signal<readonly FileRecord[]>([]);
  names(): string {
    return (
      this.files()
        .map(({ file }) => file.name)
        .join(', ') || '없음'
    );
  }
}
