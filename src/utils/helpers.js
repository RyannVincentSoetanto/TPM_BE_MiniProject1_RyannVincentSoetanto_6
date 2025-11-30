const fs = require('fs');
const path = require('path');
const dataPath = path.join(__dirname, '../../data/data.json');

const readData = () => {
    try {
        if (!fs.existsSync(dataPath)) fs.writeFileSync(dataPath, '[]');
        return JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    } catch (err) { return []; }
};

const writeData = (data) => {
    try {
        fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        return true;
    } catch (err) { return false; }
};

module.exports = { readData, writeData };