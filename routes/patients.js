const express = require('express');
const router = express.Router();
const {
  getAllPatients,
  getPatient,
  createPatient,
  updatePatient,
  deletePatient,
  getPatientAppointments,
} = require('../controllers/patientController');
const { validate, patientSchemas } = require('../middleware/validation');

router
  .route('/')
  .get(getAllPatients)
  .post(validate(patientSchemas.create), createPatient);

router
  .route('/:id')
  .get(getPatient)
  .put(validate(patientSchemas.update), updatePatient)
  .delete(deletePatient);

router.route('/:id/appointments').get(getPatientAppointments);

module.exports = router;
