const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json()); // permite que o servidor entenda JSON

app.get('/', (req, res) => {
    res.json({ message: "Servidor TechRevive rodando!" });
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000')
})