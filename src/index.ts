#!/usr/bin/env node
import { greetingCommand } from './commands/greetingCommand';
import { initCommand } from './commands/initCommand';
import { addComponentCommand } from './commands/addComponent';

const command = process.argv[2];

if (command === 'init') {
  initCommand();
} 
else if (command === 'add') {
  const componentName = process.argv[3];
  if (!componentName) {
    console.error('Please provide a component name to add.');
    process.exit(1);
  }
  addComponentCommand(componentName);
} 
else {
  greetingCommand();
}
