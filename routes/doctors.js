const express = require('express');
const router = express.Router();
const {
  getAllDoctors,
  getDoctor,
  createDoctor,
  updateDoctor,
  deleteDoctor,
  getDoctorAppointments,
} = require('../controllers/doctorController');
const { validate, doctorSchemas } = require('../middleware/validation');

router
  .route('/')
  .get(getAllDoctors)
  .post(validate(doctorSchemas.create), createDoctor);

router
  .route('/:id')
  .get(getDoctor)
  .put(validate(doctorSchemas.update), updateDoctor)
  .delete(deleteDoctor);

router.route('/:id/appointments').get(getDoctorAppointments);

module.exports = router;
