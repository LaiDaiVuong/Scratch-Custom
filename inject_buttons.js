const fs = require('fs');
let code = fs.readFileSync('node_modules/@scratch/scratch-gui/dist/scratch-gui.js', 'utf8');
const svg = 'PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHZpZXdCb3g9JzAgMCAyNCAyNCcgd2lkdGg9JzUxMicgaGVpZ2h0PSc1MTInIGZpbGw9J25vbmUnIHN0cm9rZT0nd2hpdGUnIHN0cm9rZS13aWR0aD0nMic+PHBhdGggZD0nTTIxIDEyYTkgOSAwIDExLTE4IDAgOSA5IDAgMDExOCAwem0tOS05Yy0zLjYgMC0zLjYgOS0zLjYgOXMzLjYgOSAzLjYgOWMzLjYgMCAzLjYtOSAzLjYtOXMtMy42LTktMy42LTl6bS05IDloMThNMCAxNWgyNE0wIDloMjQnLz48L3N2Zz4=';
const spriteBtn = '{title:"Tìm kiếm Online",img:"data:image/svg+xml;base64,' + svg + '",onClick:function(){window.dispatchEvent(new CustomEvent("OPEN_SEARCH_ONLINE_MODAL_SPRITE"))}},';
const backdropBtn = '{title:"Tìm kiếm Online",img:"data:image/svg+xml;base64,' + svg + '",onClick:function(){window.dispatchEvent(new CustomEvent("OPEN_SEARCH_ONLINE_MODAL_BACKDROP"))}},';

code = code.replace(/(moreButtons:\[)({title:[a-zA-Z0-9_$]{1,2}\.formatMessage\([a-zA-Z0-9_$]{1,2}\.addSpriteFromFile)/, '$1' + spriteBtn + '$2');
code = code.replace(/(moreButtons:\[)({title:[a-zA-Z0-9_$]{1,2}\.formatMessage\([a-zA-Z0-9_$]{1,2}\.addBackdropFromFile)/, '$1' + backdropBtn + '$2');

fs.writeFileSync('node_modules/@scratch/scratch-gui/dist/scratch-gui.js', code);
console.log('Successfully injected custom buttons!');
