import * as authService from '../services/authService.js';

export async function register(req, res, next) {
  try {
    const { username, password } = req.body;
    const result = await authService.register(username, password);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { username, password } = req.body;
    const result = await authService.login(username, password);
    res.json(result);
  } catch (err) {
    next(err);
  }
}
