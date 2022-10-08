export class BasePattern {
    constructor(public pattern: string) {}
    apply(pattern: string): string {
        return pattern;
    }
}