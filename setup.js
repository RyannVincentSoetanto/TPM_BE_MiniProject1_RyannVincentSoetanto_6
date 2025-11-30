const fs = require('fs');
const path = require('path');

const projectStructure = {
    'server.js': `
const app = require('./src/app');
const config = require('./src/config/app.config');

app.listen(config.port, () => {
    console.log(\`Aplikasi jalan di: http://localhost:\${config.port}\`);
});
    `,
    '.env': `
PORT=3000
NODE_ENV=development
    `,
    '.env.example': `
PORT=3000
NODE_ENV=development
    `,
    'README.md': `
# Data Teman Kelas
Mini Project 1
Aplikasi sederhana untuk mencatat kontak teman sekelas.
    `,
    '.gitignore': `
node_modules
.env
    `,

    'src/app.js': `
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const indexRoutes = require('./routes/index');
const apiRoutes = require('./routes/apiRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use('/', indexRoutes);
app.use('/api', apiRoutes);

app.use(errorHandler);

module.exports = app;
    `,

    'src/config/app.config.js': `
require('dotenv').config();
module.exports = {
    port: process.env.PORT || 3000,
    appName: 'Data Teman'
};
    `,

    'src/utils/helpers.js': `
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
    `,

    'src/middlewares/errorHandler.js': `
module.exports = (err, req, res, next) => {
    console.error(err);
    res.status(500).send('Ada yang salah di server, coba lagi nanti.');
};
    `,
    'src/middlewares/validator.js': `
const validateFriend = (req, res, next) => {
    const { nama, instagram, hobi } = req.body;
    if (!nama || !instagram || !hobi) {
        return res.status(400).send("Waduh, Nama, IG, dan Hobi harus diisi semua ya!");
    }
    next();
};
module.exports = { validateFriend };
    `,

    'src/controllers/apiController.js': `
const { readData, writeData } = require('../utils/helpers');

const getHome = (req, res) => res.render('home', { title: 'Home' });

const getForm = (req, res) => res.render('form', { title: 'Tambah Teman' });

const getList = (req, res) => {
    const teman = readData();
    res.render('list', { title: 'Daftar Teman', data: teman });
};

const addFriend = (req, res) => {
    const { nama, instagram, hobi } = req.body;
    const dataSekarang = readData();
    
    const temanBaru = {
        id: dataSekarang.length + 1,
        nama: nama,
        instagram: instagram,
        hobi: hobi,
        tgl: new Date().toLocaleDateString()
    };

    dataSekarang.push(temanBaru);
    
    writeData(dataSekarang);
    
    res.redirect('/list');
};

module.exports = { getHome, getForm, getList, addFriend };
    `,

    'src/routes/index.js': `
const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');

router.get('/', apiController.getHome);     
router.get('/add', apiController.getForm);   
router.get('/list', apiController.getList);  

module.exports = router;
    `,
    'src/routes/apiRoutes.js': `
const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');
const { validateFriend } = require('../middlewares/validator');

router.post('/add-friend', validateFriend, apiController.addFriend);

module.exports = router;
    `,

    'src/views/layout.ejs': `
<div style="padding: 10px; border-bottom: 2px solid black; margin-bottom: 20px;">
    <h3>👥 Aplikasi Teman Kelas</h3>
    <a href="/">🏠 Home</a> | 
    <a href="/add">➕ Tambah Teman</a> | 
    <a href="/list">📜 Lihat Daftar</a>
</div>
    `,
    'src/views/home.ejs': `
<!DOCTYPE html>
<html>
<head><title><%= title %></title></head>
<body style="font-family: sans-serif; padding: 20px;">
    <%- include('layout') %>
    <h2>Halo!</h2>
    <p>Ini adalah web sederhana untuk mencatat data teman sekelas.</p>
    <p>Klik menu <b>Tambah Teman</b> di atas untuk mulai.</p>
</body>
</html>
    `,
    'src/views/form.ejs': `
<!DOCTYPE html>
<html>
<head><title><%= title %></title></head>
<body style="font-family: sans-serif; padding: 20px;">
    <%- include('layout') %>
    <h2>Isi Biodata Teman</h2>
    <form action="/api/add-friend" method="POST">
        <p>
            <label>Nama Lengkap:</label><br>
            <input type="text" name="nama" placeholder="Contoh: Budi Santoso" required>
        </p>
        <p>
            <label>Instagram (@):</label><br>
            <input type="text" name="instagram" placeholder="Contoh: @budiganteng" required>
        </p>
        <p>
            <label>Hobi:</label><br>
            <input type="text" name="hobi" placeholder="Contoh: Main Game" required>
        </p>
        <button type="submit">Simpan</button>
    </form>
</body>
</html>
    `,
    'src/views/list.ejs': `
<!DOCTYPE html>
<html>
<head><title><%= title %></title></head>
<body style="font-family: sans-serif; padding: 20px;">
    <%- include('layout') %>
    <h2>Daftar Teman Saya</h2>
    <table border="1" cellpadding="10" style="border-collapse: collapse; width: 100%;">
        <tr style="background-color: #ddd;">
            <th>No</th>
            <th>Nama</th>
            <th>Instagram</th>
            <th>Hobi</th>
        </tr>
        <% if (data.length > 0) { %>
            <% data.forEach(t => { %>
                <tr>
                    <td><%= t.id %></td>
                    <td><%= t.nama %></td>
                    <td><%= t.instagram %></td>
                    <td><%= t.hobi %></td>
                </tr>
            <% }) %>
        <% } else { %>
            <tr><td colspan="4">Belum ada teman yang dicatat.</td></tr>
        <% } %>
    </table>
</body>
</html>
    `,

    'data/data.json': '[]'
};

const createProject = () => {
    console.log('Sedang membuat file-file...');
    for (const [filePath, content] of Object.entries(projectStructure)) {
        const dir = path.dirname(filePath);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(filePath, content.trim());
        console.log(`✅ File dibuat: ${filePath}`);
    }
    console.log('\nSelesai! Sekarang ketik: node server.js');
};

createProject();