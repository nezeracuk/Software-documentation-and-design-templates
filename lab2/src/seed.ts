import mongoose from 'mongoose';
import { PatientSchema } from './domain/entities/patient.entity';
import { WardSchema } from './domain/entities/ward.entity';
import { RoomSchema } from './domain/entities/room.entity';
import { BedSchema } from './domain/entities/bed.entity';

const MONGO_URI = 'mongodb://localhost:27017/hospital';

const firstNames = ['James', 'Mary', 'John', 'Sarah', 'Peter', 'Anna', 'Andrew', 'Julia', 'Steven', 'Kate'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Davis', 'Miller', 'Wilson', 'Moore', 'Taylor'];
const wardNames = ['Therapy', 'Surgery', 'Cardiology', 'Neurology', 'Pediatrics'];

function randomDate(start: Date, end: Date): Date {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function randomPhone(): string {
  return `+1${Math.floor(1000000000 + Math.random() * 9000000000)}`;
}

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');

  const Patient = mongoose.model('Patient', PatientSchema);
  const Ward = mongoose.model('Ward', WardSchema);
  const Room = mongoose.model('Room', RoomSchema);
  const Bed = mongoose.model('Bed', BedSchema);

  await Patient.deleteMany({});
  await Ward.deleteMany({});
  await Room.deleteMany({});
  await Bed.deleteMany({});

  const patientDocs: Array<{ firstName: string; lastName: string; dob: Date; phone: string }> = [];
  for (let i = 0; i < 20; i++) {
    patientDocs.push({
      firstName: firstNames[Math.floor(Math.random() * firstNames.length)],
      lastName: lastNames[Math.floor(Math.random() * lastNames.length)],
      dob: randomDate(new Date(1950, 0), new Date(2005, 0)),
      phone: randomPhone(),
    });
  }
  await Patient.insertMany(patientDocs);
  console.log(`Inserted ${patientDocs.length} patients`);

  const wardDocs = await Ward.insertMany(wardNames.map((name) => ({ name })));
  console.log(`Inserted ${wardDocs.length} wards`);

  let bedCount = 0;
  for (const ward of wardDocs) {
    for (let r = 1; r <= 3; r++) {
      const room = await Room.create({ number: `${ward.name[0]}${r}`, ward: ward._id });
      for (let b = 1; b <= 4; b++) {
        await Bed.create({
          code: `${room.number}-B${b}`,
          status: 'free',
          room: room._id,
        });
        bedCount++;
      }
    }
  }
  console.log(`Inserted ${wardDocs.length * 3} rooms, ${bedCount} beds`);

  await mongoose.disconnect();
  console.log('Seed complete');
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
