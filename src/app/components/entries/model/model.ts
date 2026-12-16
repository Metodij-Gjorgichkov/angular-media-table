interface BaseEntry {
  id: string;
  title: string;
  owner: string;
  updatedAt: string;
}

export interface ImageEntry extends BaseEntry {
  kind: 'image';
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface VideoEntry extends BaseEntry {
  kind: 'video';
  url: string;
  posterUrl: string;
  durationSeconds: number;
}

export interface TextEntry extends BaseEntry {
  kind: 'text';
  body: string;
}

export interface FileEntry extends BaseEntry {
  kind: 'file';
  url: string;
  fileName: string;
  mimeType: string;
}

export type Entry = ImageEntry | VideoEntry | TextEntry | FileEntry;
export type EntryKind = Entry['kind'];
export type DateSort = 'newest' | 'oldest' | '';
