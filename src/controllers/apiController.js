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
        tgl: new Date().toLocaleDateString() // Tanggal hari ini
    };

    dataSekarang.push(temanBaru);
    
    writeData(dataSekarang);
    
    res.redirect('/list');
};

module.exports = { getHome, getForm, getList, addFriend };