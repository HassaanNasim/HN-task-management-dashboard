const express = require('express');
const router = express.Router();
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require('../controllers/TaskController');
const protect = require('../middleware/AuthMiddleware');
const upload = require('../middleware/UploadMiddleware');

router.post('/', protect, upload.single('attachment'), createTask);
router.get('/', protect, getTasks);
router.get('/:id', protect, getTaskById);
router.put('/:id', protect, upload.single('attachment'), updateTask);
router.delete('/:id', protect, deleteTask);

module.exports = router;