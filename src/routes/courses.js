import express from 'express';
import { 
  getCourseTypes, 
  createCourseType,
  getSemesters, 
  getCourses, 
  getCourse, 
  createCourse, 
  updateCourse, 
  deleteCourse 
} from '../controllers/courseController.js';
import { protect, authorize } from '../middleware/auth.js';
import { 
  validate, 
  createCourseSchema, 
  updateCourseSchema,
  createCourseTypeSchema
} from '../utils/validation.js';

const router = express.Router();

// Public routes
router.get('/types', getCourseTypes);
router.get('/semesters', getSemesters);
router.get('/', getCourses);
router.get('/:id', getCourse);

// Protected routes (require authentication)
router.post('/', protect, validate(createCourseSchema), createCourse);
router.put('/:id', protect, validate(updateCourseSchema), updateCourse);
router.delete('/:id', protect, deleteCourse);

// Admin routes
router.post('/types', protect, authorize('admin'), validate(createCourseTypeSchema), createCourseType);

export default router; 