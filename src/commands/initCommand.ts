#!/usr/bin/env node
import * as fs from 'fs';
import * as path from 'path';

const initCommand = async () => {
  console.log("\nThe following changes will occur:");
  console.log("- A 'cui.json' configuration file will be created.");
  console.log("- The default location for components will be set to 'default'.");
  console.log("- The components will include 'button' and 'banner' (for now).\n");

  // Define the default config object
  const cuiJson = {
    version: '0.0.2',
    location: 'default',
    components: []
  };
    
  const filePath = path.resolve(process.cwd(), 'cui.json');

  fs.writeFileSync(filePath, JSON.stringify(cuiJson, null, 2));

  console.log(`\nThe 'cui.json' file has been created at: ${filePath}`);
  console.log("You can change the location and components later when the installation script is ready.\n");
};

export { initCommand };
