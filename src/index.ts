// src/index.ts

import { Command } from 'commander';
import { renameFiles } from './renamer';
import { loadConfig } from './config';

const program = new Command();

program
	.version('1.0.0')
	.description('Automatically rename files based on customizable patterns')
	.option('--pattern <pattern>', 'Renaming pattern')
	.option('--directory <directory>', 'Directory to process')
	.parse(process.argv);

const options = program.opts();

if (!options.pattern || !options.directory) {
	console.error('Pattern and directory are required');
	process.exit(1);
}

const config = loadConfig(options.pattern);

try {
	renameFiles(options.directory, config);
	console.log('Files renamed successfully');
} catch (error) {
	console.error('Error renaming files:', error);
	process.exit(1);
}
