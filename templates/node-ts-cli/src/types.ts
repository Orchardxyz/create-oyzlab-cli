export interface CliOptions {
  verbose?: boolean;
  output?: string;
  format?: 'json' | 'text';
}

export interface HelloOptions extends CliOptions {
  name?: string;
}
