#!/usr/bin/env node
import { Command } from 'commander';
import { runHelloCommand } from './commands/hello';
import { runInitCommand } from './commands/init';
import { CliOptions } from './types';

const program = new Command();

program
  .name('{{ PACKAGE_NAME }}')
  .description('{{ PACKAGE_DESCRIPTION }}')
  .version(process.env.CLI_VERSION!)
  .enablePositionalOptions()
  .passThroughOptions();

program
  .command('hello')
  .description('Say hello')
  .option('-n, --name <name>', 'Name to greet', 'World')
  .option('-v, --verbose', 'Verbose output mode')
  .action(async (options: CliOptions & { name: string }) => {
    await runHelloCommand(options);
  });

program
  .command('init')
  .description('Initialize configuration file')
  .option('-o, --output <path>', 'Output file path', '.config.json')
  .action(async (options) => {
    await runInitCommand(options);
  });

program.parse();
