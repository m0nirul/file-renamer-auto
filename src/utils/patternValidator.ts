import { PatternInterface } from '../patterns/patternInterface';

const validatePattern = (pattern: PatternInterface): boolean => {
    if (typeof pattern.apply === 'function') {
        return true;
    }
    return false;
};

export default validatePattern;
