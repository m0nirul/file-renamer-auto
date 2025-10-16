import { PatternInterface } from './patternInterface';
import { validatePattern } from '../utils/patternValidator';

export class CustomPattern implements PatternInterface {
    name: string;
    apply: (filename: string) => string;

    constructor(name: string, apply: (filename: string) => string) {
        this.name = name;
        this.apply = apply;
    }

    validate(): boolean {
        return validatePattern(this);
    }
}