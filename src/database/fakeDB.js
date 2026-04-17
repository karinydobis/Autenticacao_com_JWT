const users = [
  { id: 1, username: 'admin', password: '123', role: 'admin' },
  { id: 2, username: 'user', password: '123', role: 'usuario' },
  { id: 3, username: 'mod', password: '123', role: 'moderador' }
];

let refreshTokens = [];

module.exports = {
  users,
  refreshTokens
};