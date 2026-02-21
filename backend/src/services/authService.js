import bcrypt from 'bcryptjs';
import * as userRepository from '../repositories/userRepository.js';
import { signToken } from '../middleware/auth.js';

const SALT_ROUNDS = 10;

export async function register(username, password) {
  const trimmed = username?.trim();
  if (!trimmed || !password) {
    throw Object.assign(new Error('Username and password required'), { statusCode: 400 });
  }
  const hash = await bcrypt.hash(password, SALT_ROUNDS);
  try {
    const user = await userRepository.create(trimmed, hash);
    const token = signToken(user.id);
    return { user, token };
  } catch (err) {
    if (err.code === '23505') {
      throw Object.assign(new Error('Username already taken'), { statusCode: 400 });
    }
    throw err;
  }
}

export async function login(username, password) {
  if (!username || !password) {
    throw Object.assign(new Error('Username and password required'), { statusCode: 400 });
  }
  const user = await userRepository.findByUsername(username);
  if (!user) {
    throw Object.assign(new Error('Invalid credentials'), { statusCode: 401 });
  }
  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    throw Object.assign(new Error('Invalid credentials'), { statusCode: 401 });
  }
  const token = signToken(user.id);
  return {
    user: { id: user.id, username: user.username },
    token,
  };
}
