const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  exam: {
    type: mongoose.Schema.ObjectId,
    ref: 'Exam',
    required: true,
  },
  questionText: {
    type: String,
    required: [true, 'Please add question text'],
  },
  options: [
    {
      text: {
        type: String,
        required: true,
      },
      isCorrect: {
        type: Boolean,
        required: true,
        default: false,
      },
    },
  ],
  marks: {
    type: Number,
    required: [true, 'Please add marks for the question'],
  },
});

module.exports = mongoose.model('Question', QuestionSchema);
