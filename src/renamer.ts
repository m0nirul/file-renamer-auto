// src/renamer.ts

import * as fs from 'fs';
import * as path from 'path';

interface Config {
	pattern: string;
}

export function renameFiles(directory: string, config: Config): void {
	const files = fs.readdirSync(directory);

	files.forEach(file => {
		const oldPath = path.join(directory, file);
		const newName = applyPattern(file, config.pattern);
		const newPath = path.join(directory, newName);

		if (oldPath !== newPath) {
			fs.renameSync(oldPath, newPath);
		}
	});
}

function applyPattern(filename: string, pattern: string): string {
	// Implement pattern replacement logic here
	return pattern.replace('{filename}', path.parse(filename).name);
}
