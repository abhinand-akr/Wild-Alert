import Feedback from '../models/Feedback.js';

export const submitFeedback = async (req, res) => {
  try {
    const { message, rating } = req.body;

    if (!message || message.trim().length < 10) {
      return res.status(400).json({ message: 'Feedback message must be at least 10 characters' });
    }

    if (message.length > 2000) {
      return res.status(400).json({ message: 'Feedback message too long (max 2000 characters)' });
    }

    if (rating && (rating < 1 || rating > 5 || !Number.isInteger(rating))) {
      return res.status(400).json({ message: 'Rating must be an integer between 1 and 5' });
    }

    const feedback = await Feedback.create({
      userId: req.user._id,
      userName: req.user.name,
      userEmail: req.user.email,
      message: message.trim(),
      rating: rating || 5
    });
    res.status(201).json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({}).sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
