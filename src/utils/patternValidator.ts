import { PatternInterface } from '../patterns/patternInterface';

export class PatternValidator {
    static validate(pattern: PatternInterface): boolean {
        // Basic validation logic
        return pattern !== null && typeof pattern.apply === 'function';
    }
}

