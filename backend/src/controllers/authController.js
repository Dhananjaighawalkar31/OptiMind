const authService = require("../services/authService");

async function register(req, res, next) {
  try {
    const user = await authService.register(req.body);
    res
      .status(201)
      .json({ user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const payload = await authService.login(req.body);
    res.json(payload);
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login };
