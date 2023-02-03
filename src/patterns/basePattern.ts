import { Pattern } from './patternInterface';

export class BasePattern implements Pattern {
    apply(input: string): string {
        return input;
    }
}