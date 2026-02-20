import chalk from 'chalk';
import ora from 'ora';
import { HelloOptions } from '../types';

export async function runHelloCommand(options: HelloOptions): Promise<void> {
  const spinner = ora('Processing...').start();

  await new Promise((resolve) => setTimeout(resolve, 500));

  spinner.succeed('Done');

  console.log(chalk.green(`Hello, ${options.name ?? 'World'}!`));

  if (options.verbose) {
    console.log(chalk.gray('Options:'), options);
  }
}
