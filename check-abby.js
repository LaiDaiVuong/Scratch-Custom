const fs = require('fs');
const c = fs.readFileSync('node_modules/@scratch/scratch-gui/dist/scratch-gui.js', 'utf8');
const idx = c.indexOf('name:"Abby"');
console.log(idx > -1 ? c.substring(idx - 20, idx + 100) : 'Not found');
