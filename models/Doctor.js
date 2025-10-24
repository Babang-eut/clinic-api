const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Doctor name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    specialty: {
      type: String,
      required: [true, 'Specialty is required'],
      trim: true,
      enum: {
        values: [
          'General Practice',
          'Cardiology',
          'Dermatology',
          'Neurology',
          'Pediatrics',
          'Orthopedics',
          'Psychiatry',
          'Radiology',
          'Surgery',
          'Other',
        ],
        message: '{VALUE} is not a valid specialty',
      },
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual populate appointments
doctorSchema.virtual('appointments', {
  ref: 'Appointment',
  localField: '_id',
  foreignField: 'doctorId',
});

// Index for faster queries
doctorSchema.index({ specialty: 1 });
doctorSchema.index({ name: 1 });

module.exports = mongoose.model('Doctor', doctorSchema);
