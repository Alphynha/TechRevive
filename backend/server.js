const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const db = require('./database');
const popularBanco = require('./seed');
const componentesRoutes = require('./routes/componentes');
const tutoriaisRoutes = require('./routes/tutoriais');
const produtosRoutes = require('./routes/produtos');
const contatoRoutes = require('./routes/contato');

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.use('/api/componentes', componentesRoutes);
app.use('/api/tutoriais', tutoriaisRoutes);
app.use('/api/produtos', produtosRoutes);
app.use('/api/contato', contatoRoutes);

db.get('SELECT COUNT(*) AS total FROM componentes', (err, linha) => {
    if (!err && linha.total === 0) {
        popularBanco(db)
            .then((n) => console.log(`Banco vazio: seed automático (${n.componentes} componentes, ${n.tutoriais} tutoriais, ${n.produtos} produtos).`))
            .catch((e) => console.error('Erro no seed automático:', e.message));
    }
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000')
})