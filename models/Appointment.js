const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient',
      required: [true, 'Patient ID is required'],
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: [true, 'Doctor ID is required'],
    },
    startAt: {
      type: Date,
      required: [true, 'Start time is required'],
      validate: {
        validator: function(value) {
          return value >= new Date();
        },
        message: 'Appointment start time must be in the future',
      },
    },
    endAt: {
      type: Date,
      required: [true, 'End time is required'],
      validate: {
        validator: function(value) {
          return value > this.startAt;
        },
        message: 'End time must be after start time',
      },
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: ['scheduled', 'completed', 'cancelled', 'no-show'],
      default: 'scheduled',
    },
  },
  {
    timestamps: true,
  }
);

// Compound index to prevent double-booking
appointmentSchema.index({ doctorId: 1, startAt: 1, endAt: 1 });
appointmentSchema.index({ patientId: 1, startAt: 1 });
appointmentSchema.index({ status: 1 });

// Check for overlapping appointments before saving
appointmentSchema.pre('save', async function(next) {
  if (this.isNew || this.isModified('startAt') || this.isModified('endAt') || this.isModified('doctorId')) {
    const overlapping = await this.constructor.findOne({
      _id: { $ne: this._id },
      doctorId: this.doctorId,
      status: { $ne: 'cancelled' },
      $or: [
        { startAt: { $lt: this.endAt, $gte: this.startAt } },
        { endAt: { $gt: this.startAt, $lte: this.endAt } },
        { startAt: { $lte: this.startAt }, endAt: { $gte: this.endAt } },
      ],
    });

    if (overlapping) {
      next(new Error('Doctor already has an appointment during this time'));
    }
  }
  next();
});

module.exports = mongoose.model('Appointment', appointmentSchema);
