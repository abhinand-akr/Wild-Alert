import Notification from '../models/Notification.js';

const VALID_CITIES = ['Kannur', 'Iritty', 'Aralam', 'Mattannur', 'Other', 'All'];

export const getNotifications = async (req, res) => {
  try {
    const userCity = req.user.city || 'Kannur';
    const notifications = await Notification.find({
      $or: [{ targetCity: 'All' }, { targetCity: userCity }]
    }).sort({ createdAt: -1 });

    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const sendNotification = async (req, res) => {
  try {
    const { title, content, targetCity, isEmergencyAlert } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    if (title.length > 100) {
      return res.status(400).json({ message: 'Title too long (max 100 characters)' });
    }

    if (content.length > 2000) {
      return res.status(400).json({ message: 'Content too long (max 2000 characters)' });
    }

    const target = targetCity || 'All';
    if (!VALID_CITIES.includes(target)) {
      return res.status(400).json({ message: 'Invalid target city' });
    }

    const notification = await Notification.create({
      title: title.trim(),
      content: content.trim(),
      targetCity: target,
      senderId: req.user._id,
      isEmergencyAlert: isEmergencyAlert || false
    });

    const io = req.app.get('io');
    if (io) {
      io.emit('new_notification', notification);
    }

    res.status(201).json(notification);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const broadcastNotification = async (req, res) => {
  try {
    const { title, message, targetCity, isBroadcast } = req.body;

    if (!title || !message) {
      return res.status(400).json({ message: 'Title and message are required' });
    }

    if (title.length > 100) {
      return res.status(400).json({ message: 'Title too long (max 100 characters)' });
    }

    if (message.length > 2000) {
      return res.status(400).json({ message: 'Message too long (max 2000 characters)' });
    }

    const target = targetCity || 'All';
    if (!VALID_CITIES.includes(target)) {
      return res.status(400).json({ message: 'Invalid target city' });
    }

    const notification = await Notification.create({
      title: title.trim(),
      content: message.trim(),
      targetCity: target,
      senderId: req.user._id,
      isEmergencyAlert: isBroadcast || false
    });

    const io = req.app.get('io');
    if (io) {
      io.emit('new_notification', notification);
    }

    res.status(201).json(notification);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
