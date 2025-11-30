const validateFriend = (req, res, next) => {
    const { nama, instagram, hobi } = req.body;
    if (!nama || !instagram || !hobi) {
        return res.status(400).send("Waduh, Nama, IG, dan Hobi harus diisi semua ya!");
    }
    next();
};
module.exports = { validateFriend };