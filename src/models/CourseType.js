import mongoose from 'mongoose';

const courseTypeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Course type name is required'],
    enum: ['MCOM', 'BCOM'],
    unique: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const CourseType = mongoose.model('CourseType', courseTypeSchema);

export default CourseType; 