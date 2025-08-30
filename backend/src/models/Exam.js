const mongoose = require('mongoose');

const ExamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true,
  },
  examType: {
    type: String,
    required: [true, 'Please add an exam type'],
  },
  subject: {
    type: String,
    required: [true, 'Please add a subject'],
  },
  year: {
    type: Number,
    required: [true, 'Please add a year'],
  },
  language: {
    type: String,
    required: [true, 'Please add a language'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Exam', ExamSchema);
