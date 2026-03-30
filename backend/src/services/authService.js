const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const SALT_ROUNDS = 12;

async function register({ name, email, password }) {
  const existing = await User.findOne({ where: { email } });
  if (existing) throw { status: 400, message: "Email already in use" };
  const hash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ name, email, password: hash });
  return user;
}

async function login({ email, password }) {
  const user = await User.findOne({ where: { email } });
  if (!user) throw { status: 401, message: "Invalid credentials" };
  const match = await bcrypt.compare(password, user.password);
  if (!match) throw { status: 401, message: "Invalid credentials" };
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "12h" },
  );
  return { user: { id: user.id, name: user.name, email: user.email }, token };
}

module.exports = { register, login };
