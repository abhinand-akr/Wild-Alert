import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import EmergencyContact from './models/EmergencyContact.js';
import Config from './models/Config.js';
import mongoose from 'mongoose';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    console.log('Seeding initial database content...');

    // Seed Admin User (only if ADMIN_EMAIL and ADMIN_PASSWORD env vars are set)
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@wildalert.com';
    const adminPassword = process.env.ADMIN_PASSWORD;
    const adminExists = await User.findOne({ email: adminEmail });

    if (!adminExists && adminPassword) {
      await User.create({
        name: 'System Admin',
        email: adminEmail,
        password: adminPassword,
        phone: '9876543210',
        city: 'Kannur',
        role: 'admin',
        status: 'approved'
      });
      console.log(`✅ Default Admin Created (email: ${adminEmail})`);
    } else if (!adminExists && !adminPassword) {
      console.log('⚠️  ADMIN_PASSWORD not set in .env - skipping admin user creation');
    }

    // Seed Emergency Contacts
    const initialContacts = [
      { name: 'Kannur Forest Range Office', department: 'Forest Department', phone: '0497-2700431', city: 'Kannur', address: 'Near Civil Station, Kannur' },
      { name: 'Rapid Response Team (RRT) Iritty', department: 'Wildlife Rescue', phone: '0490-2491230', city: 'Iritty', address: 'Forest Office Complex, Iritty' },
      { name: 'Aralam Wildlife Sanctuary Control Room', department: 'Sanctuary Range', phone: '0490-2493160', city: 'Aralam', address: 'Aralam Sanctuary Gate' },
      { name: 'Mattannur Police Emergency Station', department: 'Police & Public Safety', phone: '0490-2471033', city: 'Mattannur', address: 'Main Road, Mattannur' }
    ];

    for (const contact of initialContacts) {
      const exists = await EmergencyContact.findOne({ phone: contact.phone });
      if (!exists) {
        await EmergencyContact.create(contact);
      }
    }
    console.log('✅ Default Emergency Contacts Seeded');

    // Default API URL Config
    const configExists = await Config.findOne({ key: 'detectionApiUrl' });
    if (!configExists) {
      await Config.create({
        key: 'detectionApiUrl',
        value: 'http://localhost:8000'
      });
    }

    console.log('🎉 Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
