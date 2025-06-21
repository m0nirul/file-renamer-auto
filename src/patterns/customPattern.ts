import { PatternInterface } from './patternInterface';

class CustomPattern implements PatternInterface {
    constructor(private pattern: string) {}

    apply(fileName: string): string {
        return fileName.replace(/\$\{custom\}/, this.pattern);
    }
}

export default CustomPattern;
