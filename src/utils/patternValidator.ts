import { DatePattern } from '../patterns/datePattern';

export function validatePattern(pattern: string): boolean {
    if (pattern instanceof DatePattern) {
        return validateDatePattern(pattern);
    }
    // Add other pattern validations here
    return false;
}

function validateDatePattern(pattern: DatePattern): boolean {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    return dateRegex.test(pattern.format(new Date()));
}