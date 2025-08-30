const Exam = require('../models/Exam');
const Question = require('../models/Question');

// @desc    Create new exam
// @route   POST /api/exams
// @access  Private/Admin
exports.createExam = async (req, res, next) => {
  try {
    const exam = await Exam.create(req.body);
    res.status(201).json({
      success: true,
      data: exam,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get all exams
// @route   GET /api/exams
// @access  Public
exports.getExams = async (req, res, next) => {
  try {
    const exams = await Exam.find();
    res.status(200).json({
      success: true,
      count: exams.length,
      data: exams,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get single exam
// @route   GET /api/exams/:id
// @access  Public
exports.getExam = async (req, res, next) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) {
      return res.status(404).json({ success: false, error: 'Exam not found' });
    }
    const questions = await Question.find({ exam: req.params.id });

    res.status(200).json({
      success: true,
      data: { exam, questions },
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Submit exam
// @route   POST /api/exams/:id/submit
// @access  Public
exports.submitExam = async (req, res, next) => {
  try {
    const exam = await Exam.findById(req.params.id);
    if (!exam) {
      return res.status(404).json({ success: false, error: 'Exam not found' });
    }

    const { answers } = req.body; // answers: [{ questionId: '...', selectedOption: '...' }]
    const questions = await Question.find({ exam: req.params.id });

    let score = 0;
    const results = [];

    for (const question of questions) {
      const answer = answers.find(a => a.questionId === question._id.toString());
      if (answer) {
        const correctOption = question.options.find(o => o.isCorrect);
        if (correctOption._id.toString() === answer.selectedOption) {
          score += question.marks;
        }
        results.push({
          questionId: question._id,
          selectedOption: answer.selectedOption,
          correctOption: correctOption._id,
          isCorrect: correctOption._id.toString() === answer.selectedOption,
        });
      }
    }

    res.status(200).json({
      success: true,
      data: {
        score,
        results,
        totalMarks: questions.reduce((acc, q) => acc + q.marks, 0),
      },
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
