import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import * as taskController from '../controllers/taskController.js';

const router = Router();

router.use(authMiddleware);

router.get('/', taskController.list);
router.post('/', taskController.create);
router.put('/:id', taskController.updateStatus);
router.delete('/:id', taskController.remove);

export default router;
