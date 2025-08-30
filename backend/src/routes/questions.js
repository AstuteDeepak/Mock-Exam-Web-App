const express = require('express');
const {
  addQuestion,
  updateQuestion,
  deleteQuestion,
} = require('../controllers/questions');
const { protect, authorizeAdmin } = require('../middleware/auth');

const router = express.Router({ mergeParams: true });

router.route('/').post(protect, authorizeAdmin, addQuestion);

router
  .route('/:id')
  .put(protect, authorizeAdmin, updateQuestion)
  .delete(protect, authorizeAdmin, deleteQuestion);

module.exports = router;
