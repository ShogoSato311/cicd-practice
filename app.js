const express = require('express');
const { greet } = require('./greet');
const app = express();
app.get('/', (req, res) => res.send(greet('Azure')));
app.get('/health', (req, res) => res.send('ok'));
// Azure上では環境変数PORTの番号を使う。PCでは3000番を使う
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`listening on ${port}`));