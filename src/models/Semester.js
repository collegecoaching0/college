import mongoose from 'mongoose';

const semesterSchema = new mongoose.Schema({
  number: {
    type: Number,
    required: [true, 'Semester number is required'],
    min: 1,
    max: 6
  },
  name: {
    type: String,
    required: [true, 'Semester name is required']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Compound index to ensure unique semester numbers
semesterSchema.index({ number: 1 }, { unique: true });

const Semester = mongoose.model('Semester', semesterSchema);

export default Semester; 