import { PatternInterface } from './patternInterface';

export class FileExtensionPattern implements PatternInterface {
    constructor(private extension: string) {}
    
    apply(fileName: string): string {
        return fileName + '.' + this.extension;
    }
}
