import EmergencyContact from '../models/EmergencyContact.js';

const VALID_CITIES = ['Kannur', 'Iritty', 'Aralam', 'Mattannur', 'Other', 'All'];

export const getEmergencyContacts = async (req, res) => {
  try {
    const { city } = req.query;
    let query = {};
    if (city && city !== 'All') {
      if (!VALID_CITIES.includes(city)) {
        return res.status(400).json({ message: 'Invalid city' });
      }
      query.city = city;
    }
    const contacts = await EmergencyContact.find(query).sort({ city: 1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createEmergencyContact = async (req, res) => {
  try {
    const { name, department, phone, city, address } = req.body;

    // Validation
    if (!name || !department || !phone || !city) {
      return res.status(400).json({ message: 'Name, department, phone, and city are required' });
    }

    if (!VALID_CITIES.includes(city)) {
      return res.status(400).json({ message: 'Invalid city' });
    }

    const contact = await EmergencyContact.create({
      name,
      department,
      phone,
      city,
      address
    });
    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateEmergencyContact = async (req, res) => {
  try {
    const contact = await EmergencyContact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    // Validate city if provided
    if (req.body.city && !VALID_CITIES.includes(req.body.city)) {
      return res.status(400).json({ message: 'Invalid city' });
    }

    contact.name = req.body.name || contact.name;
    contact.department = req.body.department || contact.department;
    contact.phone = req.body.phone || contact.phone;
    contact.city = req.body.city || contact.city;
    contact.address = req.body.address || contact.address;

    const updated = await contact.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteEmergencyContact = async (req, res) => {
  try {
    const contact = await EmergencyContact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }
    await contact.deleteOne();
    res.json({ message: 'Emergency contact removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
