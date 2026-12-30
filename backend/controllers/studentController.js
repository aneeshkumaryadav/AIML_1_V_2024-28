const mongoose = require('mongoose');
const Student = require('../models/Student');

exports.register = async (req, res, next) => {
  try {
    const { _id, fullName, registrationNumber } = await Student.create(req.validated);
    res.status(201).json({
      success: true,
      message: 'Student registered successfully',
      data: { _id, fullName, registrationNumber },
    });
  } catch (err) { next(err); }
};

exports.getAll = async (req, res, next) => {
  try {
    const data = await Student.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, data });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid student ID', errors: [] });
    }
    const data = await Student.findById(req.params.id).lean();
    if (!data) {
      return res.status(404).json({ success: false, message: 'Student not found', errors: [] });
    }
    res.json({ success: true, data });
  } catch (err) { next(err); }
};