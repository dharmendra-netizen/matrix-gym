import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = dir + '/' + file;
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.tsx')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk('./src');
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/text-gray-600/g, 'text-gray-300');
  content = content.replace(/text-gray-500/g, 'text-gray-400');
  content = content.replace(/text-gray-700/g, 'text-gray-300');
  content = content.replace(/border-gray-200/g, 'border-gray-800');
  content = content.replace(/bg-white/g, 'bg-matrix-gray');
  fs.writeFileSync(file, content, 'utf8');
});
console.log("Done");
