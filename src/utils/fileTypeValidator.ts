import { FileExtensionPattern } from '../patterns/fileExtensionPattern';

export const validateFileType = (fileName: string, patterns: FileExtensionPattern[]): boolean => {
    const fileExtension = fileName.split('.').pop()?.toLowerCase();
    return patterns.some(pattern => pattern.extensions.includes(fileExtension));
};