import { config } from './config';
import { preserveMetadata } from '../utils/preserveMetadata';

export class Renamer {
  async renameFiles(files: string[]): Promise<void> {
    if (config.preserveMetadata) {
      await preserveMetadata(files);
    }
    // Existing file renaming logic...
  }
}