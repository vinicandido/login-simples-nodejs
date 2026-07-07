require('dotenv').config();
const express = require("express");
const { Pool } = require("pg");

const app = express();

app.use(express.json());
app.use(express.static("public"));

const db = new Pool({
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.POSTGRES_DB
});

// === ADICIONE ESTE BLOCO AQUI ===
// Função para criar a tabela caso ela não exista
const criarTabela = async () => {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS usuarios (
                id SERIAL PRIMARY KEY,
                nome VARCHAR(100) NOT NULL,
                email VARCHAR(100) UNIQUE NOT NULL,
                senha VARCHAR(100) NOT NULL
            );
        `);
        console.log("Tabela 'usuarios' verificada/criada com sucesso!");
    } catch (err) {
        console.error("Erro ao criar tabela:", err);
    }
};
criarTabela();

// CADASTRO
app.post("/cadastro", async (req, res) => {

    const { nome, email, senha } = req.body;

    try {

        await db.query(
            "INSERT INTO usuarios (nome, email, senha) VALUES ($1, $2, $3)",
            [nome, email, senha]
        );

        res.json({
            mensagem: "Usuário criado!"
        });

    } catch (erro) {

        res.status(500).json({
            mensagem: "Erro no cadastro"
        });

    }

});


// LOGIN
app.post("/login", async (req, res) => {

    const { email, senha } = req.body;


    const resultado = await db.query(
        "SELECT * FROM usuarios WHERE email=$1 AND senha=$2",
        [email, senha]
    );


    if (resultado.rows.length > 0) {

        res.json({
            mensagem: "Login realizado!"
        });

    } else {

        res.status(401).json({
            mensagem: "Email ou senha incorretos"
        });

    }

});


app.listen(3000, () => {

    console.log("Servidor rodando na porta 3000");

});
