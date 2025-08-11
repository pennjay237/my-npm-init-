import readline from 'readline';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const ask = (question, defaultValue) => {
  return new Promise(resolve => {
    rl.question(`${question} (${defaultValue}): `, answer => {
      resolve(answer.trim() || defaultValue);
    });
  });
};

(async () => {
  console.log('pjays customised npm init');

  const name = await ask('Package name', path.basename(__dirname));
  const version = await ask('Version', '1.0.0');
  const description = await ask('Description', 'A new project');
  const entry = await ask('Entry point', 'app.js');
  const test = await ask('Test command', 'jest');
  const git = await ask('Git repository', 'https://github.com/username/repo.git');
  const keywords = await ask('Keywords (comma-separated)', '');
  const author = await ask('Author', os.userInfo().username);
  const license = await ask('License', 'ISC');

  const keywordsArray = keywords
    ? keywords.split(',').map(k => k.trim()).filter(Boolean)
    : [];

   

  const packageData = {
    name,
    version,
    description,
    main: entry,
    scripts: test ? { test } : {},
    repository: git ? { type: 'git', url: git } : {},
    keywords: keywordsArray,
    author,
    license
  };
 fs.writeFileSync(
    path.join(__dirname, 'package.json'),
    JSON.stringify(packageData, null, 2)
  );
  
  console.log(' package.json created with suces!');
  rl.close();
})();
