# File Renamer Auto

Automatically rename files based on customizable patterns. Simplifies batch renaming of files using configurable rules and patterns.

## Installation

1. Clone the repository:

	git clone https://github.com/yourusername/file-renamer-auto.git
	cd file-renamer-auto

2. Install dependencies:

	npm install

## Usage

To rename files, use the following command:

	npm start -- --pattern "pattern" --directory "path/to/directory"

### Example

Rename all files in a directory to include a prefix:

	npm start -- --pattern "prefix-" --directory "./files"

Rename files to include a timestamp:

	npm start -- --pattern "\{timestamp\}" --directory "./files"

## Configuration

Configure the renaming patterns in the `config.json` file.
