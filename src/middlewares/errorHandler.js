module.exports = (err, req, res, next) => {
    console.error(err);
    res.status(500).send('Ada yang salah di server, coba lagi nanti.');
};