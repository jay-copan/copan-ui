import * as fs from 'fs';
import * as path from 'path';

// Function to add the component to the project
const addComponentCommand = (componentName: string) => {
  const srcDir = path.resolve(process.cwd(), 'src', 'components', 'cui');
  const componentDir = path.join(srcDir, componentName);
  const componentTsxFile = path.join(componentDir, `${componentName}.tsx`);
  const componentCssFile = path.join(componentDir, `${componentName}.css`);
  const cuiJsonFilePath = path.resolve(process.cwd(), 'cui.json');

  // Check if the 'cui' folder exists, if not create it
  if (!fs.existsSync(srcDir)) {
    fs.mkdirSync(srcDir, { recursive: true });
  }

  // Create component directory and files if they don't exist
  if (!fs.existsSync(componentDir)) {
    fs.mkdirSync(componentDir, { recursive: true });

    // Create the component.tsx file
    const tsxContent = `import React from 'react';
import './${componentName}.css';

const ${componentName.charAt(0).toUpperCase() + componentName.slice(1)} = () => {
  return (
    <div className="${componentName}">
      <p>This is the ${componentName} component.</p>
    </div>
  );
}

export default ${componentName.charAt(0).toUpperCase() + componentName.slice(1)};
`;
    fs.writeFileSync(componentTsxFile, tsxContent);

    // Create the component.css file
    const cssContent = `.${componentName} {
  padding: 10px;
  background-color: lightgray;
  border-radius: 5px;
  text-align: center;
}`;
    fs.writeFileSync(componentCssFile, cssContent);

    console.log(`Component '${componentName}' created at: ${componentDir}`);
  } else {
    console.log(`Component '${componentName}' already exists.`);
    return;
  }

  // Read the existing cui.json file
  if (fs.existsSync(cuiJsonFilePath)) {
    const cuiJson = JSON.parse(fs.readFileSync(cuiJsonFilePath, 'utf-8'));

    // Add the new component to the cui.json
    if (!cuiJson.components.includes(componentName)) {
      cuiJson.components.push(componentName);

      // Write the updated JSON back to the file
      fs.writeFileSync(cuiJsonFilePath, JSON.stringify(cuiJson, null, 2));
      console.log(`Component '${componentName}' added to cui.json.`);
    } else {
      console.log(`Component '${componentName}' is already listed in cui.json.`);
    }
  } else {
    console.error('cui.json not found. Please run the "init" command first.');
  }
};

export { addComponentCommand };
