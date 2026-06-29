/**
 * Script để xóa nút Học tập khỏi menu-bar (nút này đã được thay bằng sidebar tab).
 * Chạy sau mỗi khi npm install để tránh bị reset.
 */
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'node_modules', '@scratch', 'scratch-gui', 'src', 'components', 'menu-bar', 'menu-bar.jsx');

let content = fs.readFileSync(filePath, 'utf8');

// Check if already injected
if (content.includes('OPEN_LEARNING_MODAL')) {
    console.log('Already injected, skipping.');
    process.exit(0);
}

console.log('No injection needed (sidebar approach - menu injection removed).');
console.log('Done!');
