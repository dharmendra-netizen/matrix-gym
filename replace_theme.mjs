import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (let file of list) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      results.push(file);
    }
  }
  return results;
}

const files = walk('./src');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');

  // Replace border colors
  content = content.replace(/border-gray-800/g, 'border-gray-200');
  content = content.replace(/border-gray-700/g, 'border-gray-300');
  
  // Replace text colors
  content = content.replace(/text-gray-400/g, 'text-gray-600');
  content = content.replace(/text-gray-300/g, 'text-gray-800');
  
  // A lot of text-white needs to become text-matrix-light (which will be black)
  // EXCEPT when it is accompanied by bg-matrix-yellow, bg-blue-600, bg-green-500, bg-black/50, or absolute absolute position overlays where it should stay white.
  // Actually, let's replace text-white with text-matrix-light globally, and then manually fix the buttons to have text-white again if needed.
  // Wait, an easier regex is: if a line has "bg-matrix-yellow", don't change "text-white" on that line.
  
  const lines = content.split('\n');
  const newLines = lines.map(line => {
    // If the line is a button or has bg-matrix-yellow, keep text-white
    if (line.includes('bg-matrix-yellow') || line.includes('bg-blue-600') || line.includes('bg-green-500') || line.includes('bg-black/50')) {
      return line;
    }
    // Specific case in Home hero: absolute overlay text needs to remain white if it's over an image, but there is no image!
    // The hero in Home.tsx is currently: `bg-matrix-dark z-0` with `bg-gradient-to-r from-matrix-dark...`
    // Since bg-matrix-dark will be white, the hero WILL BE WHITE. So the text MUST be black (text-matrix-light).
    
    return line.replace(/text-white/g, 'text-matrix-light');
  });
  
  content = newLines.join('\n');
  
  // Also specific bg adjustments
  content = content.replace(/bg-gray-800/g, 'bg-gray-200');
  
  fs.writeFileSync(file, content, 'utf8');
});

console.log('Done replacing tailwind classes in tsx files.');
