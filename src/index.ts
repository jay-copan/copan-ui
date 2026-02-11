#!/usr/bin/env node
import { printGreeting } from './commands/greetingCommand';
import { initCommand } from './commands/initCommand';

const command = process.argv[2];

if (command === 'init') {
  initCommand();
} else {
  printGreeting();
}
