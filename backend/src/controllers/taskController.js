import * as taskService from '../services/taskService.js';

export async function list(req, res, next) {
  try {
    const { status } = req.query;
    const tasks = await taskService.list(req.userId, status);
    res.json(tasks);
  } catch (err) {
    next(err);
  }
}

export async function create(req, res, next) {
  try {
    const { title, description } = req.body;
    const task = await taskService.create(req.userId, { title, description });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
}

export async function updateStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const task = await taskService.updateStatus(req.userId, id, status);
    res.json(task);
  } catch (err) {
    next(err);
  }
}

export async function remove(req, res, next) {
  try {
    await taskService.remove(req.userId, req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
