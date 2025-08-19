import { validatePattern } from '../patternValidator';
import { BasePattern } from '../../patterns/basePattern';

describe('patternValidator', () => {
    it('should return true for a valid pattern', () => {
        const pattern = new BasePattern('Base', /.*/);
        expect(validatePattern(pattern)).toBe(true);
    });
    it('should return false for an invalid pattern', () => {
        const pattern = {};
        expect(validatePattern(pattern)).toBe(false);
    });
});