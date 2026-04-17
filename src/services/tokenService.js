const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const config = require('../config/auth');
const db = require('../database/fakeDB');

function generateAccessToken(user) {
  return jwt.sign(
    { id: user.id, role: user.role },
    config.accessTokenSecret,
    { expiresIn: config.accessTokenExpiresIn }
  );
}

function generateRefreshToken(user) {
  const token = jwt.sign(
    { id: user.id },
    config.refreshTokenSecret,
    { expiresIn: config.refreshTokenExpiresIn }
  );

  db.refreshTokens.push(token);
  return token;
}

function verifyRefreshToken(token) {
  return jwt.verify(token, config.refreshTokenSecret);
}

function revokeRefreshToken(token) {
  db.refreshTokens = db.refreshTokens.filter(t => t !== token);
}

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  revokeRefreshToken
};