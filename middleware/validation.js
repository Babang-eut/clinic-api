const Joi = require('joi');

// Patient validation schemas
const patientSchemas = {
  create: Joi.object({
    name: Joi.string().max(100).required(),
    birthDate: Joi.date().max('now').required(),
    email: Joi.string().email().required(),
    phone: Joi.string().pattern(/^[\d\s\-\+\(\)]+$/).required(),
  }),
  update: Joi.object({
    name: Joi.string().max(100),
    birthDate: Joi.date().max('now'),
    email: Joi.string().email(),
    phone: Joi.string().pattern(/^[\d\s\-\+\(\)]+$/),
  }).min(1),
};

// Doctor validation schemas
const doctorSchemas = {
  create: Joi.object({
    name: Joi.string().max(100).required(),
    specialty: Joi.string()
      .valid(
        'General Practice',
        'Cardiology',
        'Dermatology',
        'Neurology',
        'Pediatrics',
        'Orthopedics',
        'Psychiatry',
        'Radiology',
        'Surgery',
        'Other'
      )
      .required(),
  }),
  update: Joi.object({
    name: Joi.string().max(100),
    specialty: Joi.string().valid(
      'General Practice',
      'Cardiology',
      'Dermatology',
      'Neurology',
      'Pediatrics',
      'Orthopedics',
      'Psychiatry',
      'Radiology',
      'Surgery',
      'Other'
    ),
  }).min(1),
};

// Appointment validation schemas
const appointmentSchemas = {
  create: Joi.object({
    patientId: Joi.string().hex().length(24).required(),
    doctorId: Joi.string().hex().length(24).required(),
    startAt: Joi.date().greater('now').required(),
    endAt: Joi.date().greater(Joi.ref('startAt')).required(),
    notes: Joi.string().max(500).allow(''),
    status: Joi.string().valid('scheduled', 'completed', 'cancelled', 'no-show'),
  }),
  update: Joi.object({
    patientId: Joi.string().hex().length(24),
    doctorId: Joi.string().hex().length(24),
    startAt: Joi.date().greater('now'),
    endAt: Joi.date().greater(Joi.ref('startAt')),
    notes: Joi.string().max(500).allow(''),
    status: Joi.string().valid('scheduled', 'completed', 'cancelled', 'no-show'),
  }).min(1),
};

// Validation middleware factory
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    
    if (error) {
      const errors = error.details.map((detail) => detail.message);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors,
      });
    }
    
    next();
  };
};

module.exports = {
  validate,
  patientSchemas,
  doctorSchemas,
  appointmentSchemas,
};
