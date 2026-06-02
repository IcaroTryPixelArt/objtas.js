const fs = require('fs');

const dados = fs.readFileSync('dados.json', 'utf-8');
const usuarios = JSON.parse(dados);

//usuarios.sala = 4;

usuarios.push({id : 3, nome : "carlos", idade : 14, sala : 23});
fs.writeFileSync('dados.json', JSON.stringify(usuarios, null, 2));

console.log("Usuários cadastrados");
console.log(usuarios);

//slla