const express = require('express');
const router = express.Router();
const {
  getAllAppointments,
  getAppointment,
  createAppointment,
  updateAppointment,
  deleteAppointment,
} = require('../controllers/appointmentController');
const { validate, appointmentSchemas } = require('../middleware/validation');

router
  .route('/')
  .get(getAllAppointments)
  .post(validate(appointmentSchemas.create), createAppointment);

router
  .route('/:id')
  .get(getAppointment)
  .put(validate(appointmentSchemas.update), updateAppointment)
  .delete(deleteAppointment);

module.exports = router;
