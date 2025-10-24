require('dotenv').config();
const connectDB = require('../config/database');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Patient.deleteMany();
    await Doctor.deleteMany();
    await Appointment.deleteMany();

    // Create patients
    console.log('👥 Creating patients...');
    const patients = await Patient.create([
      {
        name: 'Johhny Smith',
        birthDate: new Date('1985-03-15'),
        email: 'johhny.smiths@email.com',
        phone: '+1-555-0101',
      },
      {
        name: 'Jane Smith',
        birthDate: new Date('1990-07-22'),
        email: 'jane.smith@email.com',
        phone: '+1-555-0102',
      },
      {
        name: 'Robert Johnson',
        birthDate: new Date('1978-11-30'),
        email: 'robert.johnson@email.com',
        phone: '+1-555-0103',
      },
      {
        name: 'Emily Davis',
        birthDate: new Date('1995-05-18'),
        email: 'emily.davis@email.com',
        phone: '+1-555-0104',
      },
      {
        name: 'Michael Brown',
        birthDate: new Date('1982-09-25'),
        email: 'michael.brown@email.com',
        phone: '+1-555-0105',
      },
    ]);

    // Create doctors
    console.log('👨‍⚕️  Creating doctors...');
    const doctors = await Doctor.create([
      {
        name: 'Dr. Sarah Wilson',
        specialty: 'Cardiology',
      },
      {
        name: 'Dr. James Martinez',
        specialty: 'Pediatrics',
      },
      {
        name: 'Dr. Lisa Anderson',
        specialty: 'Dermatology',
      },
      {
        name: 'Dr. David Thompson',
        specialty: 'Orthopedics',
      },
      {
        name: 'Dr. Maria Garcia',
        specialty: 'General Practice',
      },
    ]);

    // Create appointments (future dates)
    console.log('📅 Creating appointments...');
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(9, 0, 0, 0);

    const appointments = [];
    for (let i = 0; i < 10; i++) {
      const startDate = new Date(tomorrow);
      startDate.setDate(startDate.getDate() + Math.floor(i / 2));
      startDate.setHours(9 + (i % 8));

      const endDate = new Date(startDate);
      endDate.setHours(endDate.getHours() + 1);

      appointments.push({
        patientId: patients[i % patients.length]._id,
        doctorId: doctors[i % doctors.length]._id,
        startAt: startDate,
        endAt: endDate,
        notes: `Appointment ${i + 1} - Routine checkup`,
        status: i % 5 === 0 ? 'completed' : 'scheduled',
      });
    }

    await Appointment.create(appointments);

    console.log('✅ Database seeded successfully!');
    console.log(`   - ${patients.length} patients created`);
    console.log(`   - ${doctors.length} doctors created`);
    console.log(`   - ${appointments.length} appointments created`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
