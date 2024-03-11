import { promises as fs } from 'fs';
import * as path from 'path';

export async function preserveMetadata(files: string[]): Promise<void> {
  for (const file of files) {
    const stats = await fs.stat(file);
    const metadata = {
      atime: stats.atime,
      mtime: stats.mtime,
      ctime: stats.ctime,
      mode: stats.mode,
      uid: stats.uid,
      gid: stats.gid,
    };
    // Store metadata and restore it after renaming
  }
}