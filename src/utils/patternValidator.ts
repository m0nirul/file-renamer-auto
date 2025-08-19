import { PatternInterface } from '../patterns/patternInterface';

const validatePattern = (pattern: PatternInterface): boolean => {
    const requiredFields = ['name', 'regex'];
    return requiredFields.every(field => field in pattern) && typeof pattern.regex === 'string';
};

export { validatePattern };