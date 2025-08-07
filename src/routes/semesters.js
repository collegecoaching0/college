import express from 'express';
import { 
  getSemesters, 
  getSemester, 
  createSemester, 
  updateSemester, 
  deleteSemester,
  getSemesterByNumber
} from '../controllers/semesterController.js';
import { protect, authorize } from '../middleware/auth.js';
import { 
  validate, 
  createSemesterSchema 
} from '../utils/validation.js';

const router = express.Router();

// Public routes
router.get('/', getSemesters);
router.get('/number/:number', getSemesterByNumber);
router.get('/:id', getSemester);

// Admin routes (require authentication and admin role)
router.post('/', protect, authorize('admin'), validate(createSemesterSchema), createSemester);
router.put('/:id', protect, authorize('admin'), validate(createSemesterSchema), updateSemester);
router.delete('/:id', protect, authorize('admin'), deleteSemester);

export default router; 