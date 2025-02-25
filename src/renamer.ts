import { validateFileType } from './utils/fileTypeValidator';
import { FileExtensionPattern } from './patterns/fileExtensionPattern';
import { PatternInterface } from './patterns/patternInterface';
import { preserveMetadata } from './utils/preserveMetadata';
import { validatePattern } from './utils/patternValidator';
import { dateUtils } from './utils/dateUtils';

export class Renamer {
    private patterns: PatternInterface[];
    private fileExtensionPatterns: FileExtensionPattern[];
    
    constructor(patterns: PatternInterface[], fileExtensionPatterns: FileExtensionPattern[]) {
        this.patterns = patterns;
        this.fileExtensionPatterns = fileExtensionPatterns;
    }
    
    public renameFiles(files: string[]): string[] {
        return files.map(file => {
            if (validateFileType(file, this.fileExtensionPatterns)) {
                const newName = this.applyPatterns(file);
                preserveMetadata(file, newName);
                return newName;
            }
            return file;
        });
    }
    
    private applyPatterns(fileName: string): string {
        return this.patterns.reduce((name, pattern) => {
            if (validatePattern(pattern)) {
                return pattern.apply(name);
            }
            return name;
        }, fileName);
    }
}