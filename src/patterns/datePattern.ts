import { PatternInterface } from './patternInterface';
import { validateDatePattern, formatDate } from '../utils/dateUtils';

class DatePattern implements PatternInterface {
    constructor(private pattern: string) {
        if (!validateDatePattern(pattern)) {
            throw new Error('Invalid date pattern');
        }
    }

    apply(date: Date): string {
        return this.pattern.replace(/\d{4}-\d{2}-\d{2}/, formatDate(date));
    }
}

export { DatePattern };