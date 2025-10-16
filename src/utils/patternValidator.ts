import { PatternInterface } from '../patterns/patternInterface';

export const validatePattern = (pattern: PatternInterface): boolean => {
    // Basic validation logic
    if (!pattern.name || typeof pattern.name !== 'string') {
        return false;
    }
    if (!pattern.apply || typeof pattern.apply !== 'function') {
        return false;
    }
    return true;
};

export const validatePatterns = (patterns: PatternInterface[]): boolean => {
    return patterns.every(validatePattern);
};