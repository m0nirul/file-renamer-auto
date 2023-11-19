import { validatePatterns } from './utils/patternValidator';

const renamer = (files: string[], patterns: string[]) => {
    const validPatterns = validatePatterns(patterns);
    // existing code
};

export default renamer;