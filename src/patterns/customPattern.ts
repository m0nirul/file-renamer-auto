import { BasePattern } from './basePattern';

export class CustomPattern extends BasePattern {
    constructor(pattern: string) {
        super(pattern);
    }
    apply(pattern: string): string {
        return super.apply(pattern);
    }
}