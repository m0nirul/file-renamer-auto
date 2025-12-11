# File Renamer Auto

## Overview
File Renamer Auto is a tool that automatically renames files based on customizable patterns. It supports batch processing and preserves file metadata.

## Features
- Customizable naming patterns
- Batch processing
- Preserve file metadata

## Installation

```bash
npm install file-renamer-auto
```

## Usage

### Basic Usage
To use File Renamer Auto, you need to configure the renaming patterns and then run the tool.

```typescript
import { Renamer } from 'file-renamer-auto';
import { BasePattern } from 'file-renamer-auto/patterns/basePattern';
import { CustomPattern } from 'file-renamer-auto/patterns/customPattern';

const renamer = new Renamer();
renamer.addPattern(new BasePattern());
renamer.addPattern(new CustomPattern());

renamer.renameFiles('path/to/files');
```

### Configuration
You can configure the renaming patterns by creating instances of the pattern classes and adding them to the renamer.

```typescript
import { DatePattern } from 'file-renamer-auto/patterns/datePattern';
import { FileExtensionPattern } from 'file-renamer-auto/patterns/fileExtensionPattern';

const renamer = new Renamer();
renamer.addPattern(new DatePattern());
renamer.addPattern(new FileExtensionPattern());

renamer.renameFiles('path/to/files');
```

## Patterns
File Renamer Auto supports various patterns for renaming files. You can create your own patterns by implementing the `PatternInterface`.

### Available Patterns
- `BasePattern`: Basic pattern that renames files with a sequential number.
- `CustomPattern`: Custom pattern that allows you to define your own renaming logic.
- `DatePattern`: Pattern that includes the current date in the filename.
- `FileExtensionPattern`: Pattern that preserves the original file extension.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request.
