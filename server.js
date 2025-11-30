const app = require('./src/app');
const config = require('./src/config/app.config');

app.listen(config.port, () => {
    console.log(`Aplikasi jalan di: http://localhost:${config.port}`);
});