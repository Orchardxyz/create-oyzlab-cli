import { input, confirm } from '@inquirer/prompts';
import { writeFileSync } from 'fs';
import chalk from 'chalk';

interface InitOptions {
  output: string;
}

const defaultConfig = {
  version: '1',
  settings: {},
};

export async function runInitCommand(options: InitOptions): Promise<void> {
  console.log(chalk.cyan('Initializing configuration...\n'));

  const outputPath = await input({
    message: 'Output file path:',
    default: options.output,
  });

  const confirmed = await confirm({
    message: `Create config at ${outputPath}?`,
    default: true,
  });

  if (!confirmed) {
    console.log(chalk.yellow('Aborted.'));
    return;
  }

  writeFileSync(outputPath, JSON.stringify(defaultConfig, null, 2) + '\n', 'utf-8');
  console.log(chalk.green(`\nConfig written to ${outputPath}`));
}
