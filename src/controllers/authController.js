const db = require('../database/fakeDB');
const tokenService = require('../services/tokenService');

exports.login = (req, res) => {
  const { username, password } = req.body;

  const user = db.users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: 'Credenciais inválidas' });
  }

  const accessToken = tokenService.generateAccessToken(user);
  const refreshToken = tokenService.generateRefreshToken(user);

  res.json({
    accessToken,
    refreshToken
  });
};

exports.refresh = (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken || !db.refreshTokens.includes(refreshToken)) {
    return res.status(403).json({ message: 'Refresh Token inválido' });
  }

  try {
    const payload = tokenService.verifyRefreshToken(refreshToken);

    // ROTAÇÃO (revoga o antigo)
    tokenService.revokeRefreshToken(refreshToken);

    const user = db.users.find(u => u.id === payload.id);

    const newAccessToken = tokenService.generateAccessToken(user);
    const newRefreshToken = tokenService.generateRefreshToken(user);

    res.json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken
    });

  } catch (err) {
    return res.status(403).json({ message: 'Token inválido ou expirado' });
  }
};

exports.logout = (req, res) => {
  const { refreshToken } = req.body;

  tokenService.revokeRefreshToken(refreshToken);

  res.json({ message: 'Logout realizado' });
};