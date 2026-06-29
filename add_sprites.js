const fs = require('fs');
const path = require('path');

const spritesPath = path.join(__dirname, 'node_modules', '@scratch', 'scratch-gui', 'src', 'lib', 'libraries', 'sprites.json');
const sprites = JSON.parse(fs.readFileSync(spritesPath, 'utf8'));

// Check if Mr Hien already exists
if (!sprites.find(s => s.name === 'Mr Hien')) {
    sprites.push({
        name: "Mr Hien",
        tags: ["people", "teacher"],
        isStage: false,
        costumes: [
            {
                name: "Mr Hien",
                assetId: "b31ebc552bf9b169cecca3429f7de573",
                md5ext: "b31ebc552bf9b169cecca3429f7de573.svg",
                dataFormat: "svg",
                bitmapResolution: 1,
                rotationCenterX: 50,
                rotationCenterY: 50,
                tags: ["people", "teacher"]
            }
        ],
        sounds: [],
        variables: {},
        blocks: {}
    });
}

if (!sprites.find(s => s.name === 'Sao Viet')) {
    sprites.push({
        name: "Sao Viet",
        tags: ["people"],
        isStage: false,
        costumes: [
            {
                name: "Sao Viet",
                assetId: "90bc7be9f0aa831007e41d6917917640",
                md5ext: "90bc7be9f0aa831007e41d6917917640.svg",
                dataFormat: "svg",
                bitmapResolution: 1,
                rotationCenterX: 50,
                rotationCenterY: 50,
                tags: ["people"]
            }
        ],
        sounds: [],
        variables: {},
        blocks: {}
    });
}

fs.writeFileSync(spritesPath, JSON.stringify(sprites, null, 4));
console.log('Sprites added to sprites.json');
