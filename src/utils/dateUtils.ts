export const validateDatePattern = (pattern: string): boolean => {
    const dateRegex = /\d{4}-\d{2}-\d{2}/;
    return dateRegex.test(pattern);
};

export const formatDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};
