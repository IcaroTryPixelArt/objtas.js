const prompt = require('prompt-sync')();
const fs = require('fs');

let dados = fs.readFileSync('dados.json', 'utf-8');
let usuarios = JSON.parse(dados);

//usuarios.sala = 4;

const nome = prompt("digitte lo nombre: ");
const idade = parseInt(prompt("digite la idade: ")); //parseInt: converte uma string para um innteiro
const sala = parseInt(prompt("onde tu estuda: "));

const novoUsuário = {
        id: usuarios.length + 1,
        nome,
        idade,
        sala
};

usuarios.push(novoUsuário);
fs.writeFileSync('dados.json', JSON.stringify(usuarios, null, 2));