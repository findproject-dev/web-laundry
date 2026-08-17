const fs = require('fs');
const path = require('path');

const dir = 'src';

const mappings = {
  '--spacing-1': '--spacing-xs',
  '--spacing-2': '--spacing-sm',
  '--spacing-3': '0.75rem', /* Fallback for 3 */
  '--spacing-4': '--spacing-md',
  '--spacing-5': '1.25rem', /* Fallback */
  '--spacing-6': '--spacing-lg',
  '--spacing-8': '--spacing-xl',
  '--spacing-10': '2.5rem', /* Fallback */
  '--spacing-12': '--spacing-2xl',
  '--spacing-16': '--spacing-3xl',
  '--spacing-20': '5rem', /* Fallback */
  '--spacing-24': '--spacing-4xl',
  '--radius-xl': '--radius-lg',
  '--radius-2xl': '--radius-lg'
};

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = dir + '/' + file;
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.astro') || file.endsWith('.css') || file.endsWith('.ts')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk(dir);

files.forEach(file => {
  if (file.includes('global.css')) return;
  let content = fs.readFileSync(file, 'utf8');
  let original = content;
  
  for (const [oldVal, newVal] of Object.entries(mappings)) {
    const regex = new RegExp(`var\\(${oldVal}\\)`, 'g');
    if (newVal.startsWith('--')) {
      content = content.replace(regex, `var(${newVal})`);
    } else {
      content = content.replace(regex, newVal);
    }
  }

  // Replace utility classes
  content = content.replace(/gap-2/g, 'gap-sm');
  content = content.replace(/gap-4/g, 'gap-md');
  content = content.replace(/gap-6/g, 'gap-lg');
  content = content.replace(/gap-8/g, 'gap-xl');
  content = content.replace(/gap-12/g, 'gap-2xl');

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated ${file}`);
  }
});
