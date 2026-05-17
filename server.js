const express = require('express');
const app = express();
app.use(express.json());

const usuarios = [
  { id: 1, nome: 'Ana', email: 'ana@ex.com', senhaHash: 'hash123', role: 'admin',
    createdAt: '2024-01-01', updatedAt: '2024-06-01', ultimoLogin: '2024-11-01',
    bio: 'Desenvolvedora', telefone: '11999999999', endereco: 'Rua A, 123' },
];

// TODO: implementar sparse fieldsets com ?fields=id,nome,email
// Atualmente retorna todos os campos incluindo senhaHash!
app.get('/usuarios', (req, res) => {
  res.json(usuarios); // retorna senhaHash e todos os campos
});

app.get('/usuarios/:id', (req, res) => {
  const u = usuarios.find(u => u.id === +req.params.id);
  if (!u) return res.status(404).json({ erro: 'Não encontrado' });
  res.json(u); // retorna senhaHash
});

app.listen(3000);
