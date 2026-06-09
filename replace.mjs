import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      results.push(file);
    }
  });
  return results;
}

const files = walk('src').filter(f => f.endsWith('.tsx') || f.endsWith('.css'));
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/matrix-red/g, 'matrix-yellow');
  content = content.replace(/rgba\(239,35,60,/g, 'rgba(250,204,21,');
  fs.writeFileSync(file, content);
});
console.log('Done');
