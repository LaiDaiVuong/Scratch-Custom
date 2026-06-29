const fs = require('fs');

const cat = fs.readFileSync('node_modules/@scratch/scratch-gui/src/lib/default-project/bcf454acf82e4504149f7ffe07081dbc.svg', 'utf8');
const hien = fs.readFileSync('Mr Hien.svg', 'utf8');
let bundle = fs.readFileSync('node_modules/@scratch/scratch-gui/dist/scratch-gui.js', 'utf8');

// Stringify to escape exactly as webpack does
const catStringified = JSON.stringify(cat).slice(1, -1);
const hienStringified = JSON.stringify(hien).slice(1, -1);

let replaced = false;

if (bundle.includes(catStringified)) {
    bundle = bundle.replace(catStringified, hienStringified);
    // Replace the asset ID
    bundle = bundle.replace(/bcf454acf82e4504149f7ffe07081dbc/g, 'b31ebc552bf9b169cecca3429f7de573');
    // Also remove costume 2 of the cat
    const catCostume2 = fs.readFileSync('node_modules/@scratch/scratch-gui/src/lib/default-project/0fb9be3e8397c983338cb71dc84d0b25.svg', 'utf8');
    const catCostume2Str = JSON.stringify(catCostume2).slice(1, -1);
    if (bundle.includes(catCostume2Str)) {
        bundle = bundle.replace(catCostume2Str, '');
    }
    bundle = bundle.replace(/0fb9be3e8397c983338cb71dc84d0b25/g, 'b31ebc552bf9b169cecca3429f7de573');
    
    // Replace name 'Sprite1' (localized as t(..., {index:1})) with 'Mr Hien'
    // The exact minified string depends on the build. 
    // We can just replace the name in the default project JSON.
    // The default project is generated dynamically, so the name is t(something.sprite, {index:1})
    // Let's replace the whole costume array to just have one costume?
    // It's probably easier to just replace the ID and the SVG content.
    
    fs.writeFileSync('node_modules/@scratch/scratch-gui/dist/scratch-gui.js', bundle);
    console.log('Successfully replaced Cat with Mr Hien in bundle.');
} else {
    console.log('Cat string not found in bundle.');
    // Let's try another approach to find it. Webpack might have replaced \n with \n string etc differently.
    // Sometimes raw-loader escapes differently.
}
