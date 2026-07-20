const fs = require('fs');
const path = require('path');

const pastaDados = path.join(__dirname, 'dados');

function lerDados(nome) {
    return JSON.parse(fs.readFileSync(path.join(pastaDados, nome), 'utf-8'));
}

function popularBanco(db, { limpar = false } = {}) {
    const componentes = lerDados('componentes.json');
    const tutoriais = lerDados('tutoriais.json');
    const produtos = lerDados('produtos.json');

    return new Promise((resolve, reject) => {
        db.serialize(() => {
            if (limpar) {
                db.run('DELETE FROM componentes');
                db.run('DELETE FROM tutoriais');
                db.run('DELETE FROM produtos');
            }

            const insComp = db.prepare(
                'INSERT INTO componentes (id, nome, descricao, imagem_url) VALUES (?, ?, ?, ?)'
            );
            componentes.forEach((c) => {
                insComp.run(c.id, c.nome, c.descricao, c.imagem_url);
            });
            insComp.finalize();

            const insTut = db.prepare(
                `INSERT INTO tutoriais
                (id, titulo, nivel, tempo, imagem_url, resumo, video_url, descricao, passos, ferramentas, componente_id)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
            );
            tutoriais.forEach((t) => {
                insTut.run(
                    t.id, t.titulo, t.nivel, t.tempo, t.imagem_url, t.resumo, t.video_url, t.descricao,
                    JSON.stringify(t.passos || []),
                    JSON.stringify(t.ferramentas || []),
                    t.componente_id || null
                );
            });
            insTut.finalize();

            const insProd = db.prepare(
                `INSERT INTO produtos
                (id, titulo, descricao, preco, imagem_url, tags_categoria, usuario_id)
                VALUES (?, ?, ?, ?, ?, ?, ?)`
            );
            produtos.forEach((p) => {
                insProd.run(
                    p.id, p.titulo, p.descricao, p.preco, p.imagem_url,
                    JSON.stringify(p.tags_categoria || []),
                    p.usuario_id
                );
            });
            insProd.finalize((err) => {
                if (err) return reject(err);
                resolve({
                    componentes: componentes.length,
                    tutoriais: tutoriais.length,
                    produtos: produtos.length,
                });
            });
        });
    });
}

module.exports = popularBanco;

if (require.main === module) {
    const db = require('./database');
    popularBanco(db, { limpar: true })
        .then((n) => {
            console.log(
                `Seed concluído: ${n.componentes} componentes, ` +
                `${n.tutoriais} tutoriais, ${n.produtos} produtos.`
            );
            db.close();
        })
        .catch((err) => {
            console.error('Erro no seed:', err.message);
            db.close();
        });
}
