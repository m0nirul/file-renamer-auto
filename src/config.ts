export interface Config {
  patterns: string[];
  preserveMetadata: boolean;
}

export const config: Config = {
  patterns: [],
  preserveMetadata: true
};