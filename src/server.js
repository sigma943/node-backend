import express from 'express';

const app = express();
let name = "Dawid";

app.get('/', (req, res) => {
    res.send(`Hello ${name}`);
});

app.get('/api/hello', (req, res) => {
    res.json({message: 'Hello from API'});
});

app.listen(3000, () => {
    console.log('Server run on http://localhost:3000');
});

