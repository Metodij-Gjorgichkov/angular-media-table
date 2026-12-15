import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FilePreview } from './file-preview';

describe('FilePreview', () => {
  let component: FilePreview;
  let fixture: ComponentFixture<FilePreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilePreview],
    }).compileComponents();

    fixture = TestBed.createComponent(FilePreview);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('entry', {
      id: '1',
      title: 'Title',
      owner: 'Anna',
      updatedAt: '2026-12-10T08:15:00Z',
      kind: 'file',
      url: '/file.pdf',
      fileName: 'file.pdf',
      mimeType: 'application/pdf',
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
