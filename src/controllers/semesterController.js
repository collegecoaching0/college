import Semester from '../models/Semester.js';

// @desc    Get all semesters
// @route   GET /api/semesters
// @access  Public
export const getSemesters = async (req, res, next) => {
  try {
    const semesters = await Semester.find({ isActive: true }).sort({ number: 1 });
    
    res.status(200).json({
      success: true,
      data: semesters
    });
  } catch (error) {
    console.error('❌ Get semesters error:', error);
    next(error);
  }
};

// @desc    Get single semester
// @route   GET /api/semesters/:id
// @access  Public
export const getSemester = async (req, res, next) => {
  try {
    const semester = await Semester.findById(req.params.id);
    
    if (!semester) {
      return res.status(404).json({
        success: false,
        error: 'Semester not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: semester
    });
  } catch (error) {
    console.error('❌ Get semester error:', error);
    next(error);
  }
};

// @desc    Create semester
// @route   POST /api/semesters
// @access  Private (Admin only)
export const createSemester = async (req, res, next) => {
  try {
    const { number } = req.body;
    
    // Check if semester number already exists
    const existingSemester = await Semester.findOne({ number });
    if (existingSemester) {
      return res.status(400).json({
        success: false,
        error: 'Semester with this number already exists'
      });
    }
    
    // Automatically generate semester name
    const name = `Semester ${number}`;
    
    const semester = await Semester.create({
      number,
      name
    });
    
    res.status(201).json({
      success: true,
      message: 'Semester created successfully',
      data: semester
    });
  } catch (error) {
    console.error('❌ Create semester error:', error);
    next(error);
  }
};

// @desc    Update semester
// @route   PUT /api/semesters/:id
// @access  Private (Admin only)
export const updateSemester = async (req, res, next) => {
  try {
    const semester = await Semester.findById(req.params.id);
    
    if (!semester) {
      return res.status(404).json({
        success: false,
        error: 'Semester not found'
      });
    }
    
    // Check if updating number and if it already exists
    if (req.body.number && req.body.number !== semester.number) {
      const existingSemester = await Semester.findOne({ number: req.body.number });
      if (existingSemester) {
        return res.status(400).json({
          success: false,
          error: 'Semester with this number already exists'
        });
      }
      
      // Update name automatically if number changes
      req.body.name = `Semester ${req.body.number}`;
    }
    
    const updatedSemester = await Semester.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    res.status(200).json({
      success: true,
      message: 'Semester updated successfully',
      data: updatedSemester
    });
  } catch (error) {
    console.error('❌ Update semester error:', error);
    next(error);
  }
};

// @desc    Delete semester
// @route   DELETE /api/semesters/:id
// @access  Private (Admin only)
export const deleteSemester = async (req, res, next) => {
  try {
    const semester = await Semester.findById(req.params.id);
    
    if (!semester) {
      return res.status(404).json({
        success: false,
        error: 'Semester not found'
      });
    }
    
    await Semester.findByIdAndDelete(req.params.id);
    
    res.status(200).json({
      success: true,
      message: 'Semester deleted successfully'
    });
  } catch (error) {
    console.error('❌ Delete semester error:', error);
    next(error);
  }
};

// @desc    Get semester by number
// @route   GET /api/semesters/number/:number
// @access  Public
export const getSemesterByNumber = async (req, res, next) => {
  try {
    const semester = await Semester.findOne({ 
      number: req.params.number, 
      isActive: true 
    });
    
    if (!semester) {
      return res.status(404).json({
        success: false,
        error: 'Semester not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: semester
    });
  } catch (error) {
    console.error('❌ Get semester by number error:', error);
    next(error);
  }
}; 