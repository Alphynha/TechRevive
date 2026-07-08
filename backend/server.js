const express = require('express');
const cors = require('cors');
const app = express();
const authRoutes = require('./routes/auth');
const componentesRoutes = require('./routes/componentes');
const tutoriaisRoutes = require('./routes/tutoriais');
const produtosRoutes = require('./routes/produtos');

app.use(cors());
app.use(express.json()); // permite que o servidor entenda JSON

app.use('/api/auth', authRoutes);
app.use('/api/componentes', componentesRoutes);
app.use('/api/tutoriais', tutoriaisRoutes);
app.use('/api/produtos', produtosRoutes);

app.get('/', (req, res) => {
    res.json({ message: "Servidor TechRevive rodando!" });
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000')
})