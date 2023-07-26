export abstract class BasePattern {
    abstract transform(name: string): string;
    
    protected capitalizeFirstLetter(str: string): string {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
    
    protected toLowerCase(str: string): string {
        return str.toLowerCase();
    }
    
    protected toUpperCase(str: string): string {
        return str.toUpperCase();
    }
}