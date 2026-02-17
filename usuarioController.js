let usuarios = [];
let id = 1;
exports.criar = (req, res) => {
  const { nome, email } = req.body;
  const novoUsuario = { id: id++, nome, email };
  usuarios.push(novoUsuario);
  return res.status(201).json(novoUsuario);
};
exports.listar = (req, res) => {
    return res.json(usuarios);
};

exports.buscarPorId = (req, res) => {
  const usuario = usuarios.find(u => u.id == req.params.id);
  if (!usuario) {
    return res.status(404).json({ erro: "Usuário não encontrado" });
  }
  return res.json(usuario);
};
exports.atualizar = (req, res) => {
  const usuario = usuarios.find(u => u.id == req.params.id);
  if (!usuario) {
    return res.status(404).json({ erro: "Usuário não encontrado" });
  }
  const { nome, email } = req.body;
  usuario.nome = nome || usuario.nome;
  usuario.email = email || usuario.email;
  return res.json(usuario);
};
exports.deletar = (req, res) => {
  usuarios = usuarios.filter(u => u.id != req.params.id);
  return res.status(204).send();
};


