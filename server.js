const express = require('express');
const bodyParser = require('body-parser');
const QRCode = require('qrcode');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(express.static('public'));

// Home Page
app.get('/', (req, res) => {
    res.render('index', { qr_code: null });
});

// Generate QR Code
app.post('/generate', (req, res) => {
    const text = req.body.qrText;
    QRCode.toDataURL(text, (err, url) => {
        if(err) res.send("Error occurred");
        else res.render('index', { qr_code: url });
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
