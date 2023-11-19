export const isValidPattern = (pattern: string): boolean => {
    const patternRegex = /^\w+(\s*\w+)*$/;
    return patternRegex.test(pattern);
};

export const validatePatterns = (patterns: string[]): string[] => {
    return patterns.filter(isValidPattern);
};