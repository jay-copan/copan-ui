#!/usr/bin/env node
import * as fs from 'fs';
import * as path from 'path';
import inquirer from 'inquirer';

// Function to print a simple greeting message
const printGreeting = () => {
  console.log("Welcome to copan-ui initialization!");
  console.log("This command will create a 'cui.json' file with the default settings.");
  console.log("You can later modify the installation location and components.\n");
};

// Define the `init` command function
const initCommand = async () => {
  // Print the greeting message
  printGreeting();

  // Provide a description of the changes happening
  console.log("\nThe following changes will occur:");
  console.log("- A 'cui.json' configuration file will be created.");
  console.log("- The default location for components will be set to 'default'.");
  console.log("- The components will include 'button' and 'banner' (for now).\n");

  // Define the default config object
  const cuiJson = {
    version: '0.0.2',  // Version of the script
    location: 'default', // Default location for components
    components: [] // Default components
  };

  // Define the path for cui.json
  const filePath = path.resolve(process.cwd(), 'cui.json');

  // Write the cui.json file
  fs.writeFileSync(filePath, JSON.stringify(cuiJson, null, 2));

  // Confirmation message
  console.log(`\nThe 'cui.json' file has been created at: ${filePath}`);
  console.log("You can change the location and components later when the installation script is ready.\n");
};

// Command to handle `copan-ui init`
const command = process.argv[2];

if (command === 'init') {
  initCommand();
} else {
  console.log("Welcome to copan-ui! Use 'copan-ui init' to initialize your setup.");
}
