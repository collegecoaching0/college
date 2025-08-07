import Course from '../models/Course.js';
import CourseType from '../models/CourseType.js';
import Semester from '../models/Semester.js';

// @desc    Get all course types (MCOM/BCOM)
// @route   GET /api/courses/types
// @access  Public
export const getCourseTypes = async (req, res, next) => {
  try {
    const courseTypes = await CourseType.find({ isActive: true }).sort({ name: 1 });
    
    res.status(200).json({
      success: true,
      data: courseTypes
    });
  } catch (error) {
    console.error('❌ Get course types error:', error);
    next(error);
  }
};

// @desc    Create course type
// @route   POST /api/courses/types
// @access  Private (Admin only)
export const createCourseType = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    
    // Check if course type already exists
    const existingCourseType = await CourseType.findOne({ name });
    if (existingCourseType) {
      return res.status(400).json({
        success: false,
        error: 'Course type already exists'
      });
    }
    
    const courseType = await CourseType.create({
      name,
      description
    });
    
    res.status(201).json({
      success: true,
      message: 'Course type created successfully',
      data: courseType
    });
  } catch (error) {
    console.error('❌ Create course type error:', error);
    next(error);
  }
};

// @desc    Get all semesters
// @route   GET /api/courses/semesters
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

// @desc    Get all languages
// @route   GET /api/courses/languages
// @access  Public
export const getLanguages = async (req, res, next) => {
  try {
    const languages = await Language.find({ isActive: true }).sort({ name: 1 });
    
    res.status(200).json({
      success: true,
      data: languages
    });
  } catch (error) {
    console.error('❌ Get languages error:', error);
    next(error);
  }
};

// @desc    Get courses with filters
// @route   GET /api/courses
// @access  Public
export const getCourses = async (req, res, next) => {
  try {
    const { courseType, semester, language } = req.query;
    
    // Build filter object
    const filter = { isActive: true };
    
    if (courseType) {
      const courseTypeDoc = await CourseType.findOne({ name: courseType, isActive: true });
      if (courseTypeDoc) {
        filter.courseType = courseTypeDoc._id;
      }
    }
    
    if (semester) {
      const semesterDoc = await Semester.findOne({ number: semester, isActive: true });
      if (semesterDoc) {
        filter.semester = semesterDoc._id;
      }
    }
    
    if (language) {
      filter.language = language;
    }
    
    const courses = await Course.find(filter)
      .populate('courseType', 'name')
      .populate('semester', 'number name')
      .populate('createdBy', 'email collegeName')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses
    });
  } catch (error) {
    console.error('❌ Get courses error:', error);
    next(error);
  }
};

// @desc    Get single course
// @route   GET /api/courses/:id
// @access  Public
export const getCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('courseType', 'name')
      .populate('semester', 'number name')
      .populate('createdBy', 'email collegeName');
    
    if (!course) {
      return res.status(404).json({
        success: false,
        error: 'Course not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: course
    });
  } catch (error) {
    console.error('❌ Get course error:', error);
    next(error);
  }
};

// @desc    Create course
// @route   POST /api/courses
// @access  Private
export const createCourse = async (req, res, next) => {
  try {
    const { name, description, courseType, semester, language, videoLinks } = req.body;
    
    // Verify course type exists
    const courseTypeDoc = await CourseType.findById(courseType);
    if (!courseTypeDoc) {
      return res.status(400).json({
        success: false,
        error: 'Invalid course type'
      });
    }
    
    // Verify semester exists
    const semesterDoc = await Semester.findById(semester);
    if (!semesterDoc) {
      return res.status(400).json({
        success: false,
        error: 'Invalid semester'
      });
    }
    
    // Validate language
    if (!['English', 'Gujarati'].includes(language)) {
      return res.status(400).json({
        success: false,
        error: 'Language must be either English or Gujarati'
      });
    }
    
    const course = await Course.create({
      name,
      description,
      courseType,
      semester,
      language,
      videoLinks,
      createdBy: req.user.id
    });
    
    const populatedCourse = await Course.findById(course._id)
      .populate('courseType', 'name')
      .populate('semester', 'number name')
      .populate('createdBy', 'email collegeName');
    
    res.status(201).json({
      success: true,
      message: 'Course created successfully',
      data: populatedCourse
    });
  } catch (error) {
    console.error('❌ Create course error:', error);
    next(error);
  }
};

// @desc    Update course
// @route   PUT /api/courses/:id
// @access  Private
export const updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({
        success: false,
        error: 'Course not found'
      });
    }
    
    // Check if user is the creator or admin
    if (course.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this course'
      });
    }
    
    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('courseType', 'name')
      .populate('semester', 'number name')
      .populate('createdBy', 'email collegeName');
    
    res.status(200).json({
      success: true,
      message: 'Course updated successfully',
      data: updatedCourse
    });
  } catch (error) {
    console.error('❌ Update course error:', error);
    next(error);
  }
};

// @desc    Delete course
// @route   DELETE /api/courses/:id
// @access  Private
export const deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({
        success: false,
        error: 'Course not found'
      });
    }
    
    // Check if user is the creator or admin
    if (course.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to delete this course'
      });
    }
    
    await Course.findByIdAndDelete(req.params.id);
    
    res.status(200).json({
      success: true,
      message: 'Course deleted successfully'
    });
  } catch (error) {
    console.error('❌ Delete course error:', error);
    next(error);
  }
}; 