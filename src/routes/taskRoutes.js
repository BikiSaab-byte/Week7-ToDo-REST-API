const express = require('express');
const controller = require('../controllers/taskController');
const validateObjectId = require('../middleware/validateObjectId');

const router = express.Router();

router.route('/').post(controller.createTask).get(controller.getTasks);

router
  .route('/:id')
  .all(validateObjectId)
  .get(controller.getTaskById)
  .put(controller.putTask)
  .patch(controller.patchTask)
  .delete(controller.deleteTask);

module.exports = router;
