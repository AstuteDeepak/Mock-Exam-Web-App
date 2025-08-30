const express = require('express');
const {
  createExam,
  getExams,
  getExam,
  submitExam,
} = require('../controllers/exams');
const { protect, authorizeAdmin } = require('../middleware/auth');

const router = express.Router();

router
  .route('/')
  .post(protect, authorizeAdmin, createExam)
  .get(getExams);

router.route('/:id').get(getExam);

router.route('/:id/submit').post(submitExam);

module.exports = router;
