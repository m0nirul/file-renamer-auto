import { isValidDate } from './dateUtils';

export const validatePattern = (pattern: string): boolean => {
    try {
        const date = new Date(pattern);
        return !isNaN(date.getTime());
    } catch (e) {
        return false;
    }
};

export const validateDatePattern = (pattern: string): boolean => {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(pattern)) {
        return false;
    }
    return isValidDate(pattern);
};