import ChatMessage from '../models/ChatMessage.js';
import User from '../models/User.js';

export const getMessages = async (req, res) => {
  try {
    const currentUserId = req.user._id;
    const isAdmin = req.user.role === 'admin';
    const { userId } = req.query;

    let query;
    if (isAdmin && userId) {
      // Admin viewing messages with a specific user
      query = {
        $or: [
          { senderId: currentUserId, receiverId: userId },
          { senderId: userId, receiverId: currentUserId }
        ]
      };
    } else if (isAdmin) {
      // Admin viewing all messages (inbox view) - show messages where admin is sender or receiver
      query = {
        $or: [
          { senderId: currentUserId },
          { receiverId: currentUserId }
        ]
      };
    } else {
      // Regular user - only see their messages with admin
      query = {
        $or: [
          { senderId: currentUserId },
          { receiverId: currentUserId }
        ]
      };
    }

    const messages = await ChatMessage.find(query).sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { message, receiverId } = req.body;
    const isAdmin = req.user.role === 'admin';

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ message: 'Message cannot be empty' });
    }

    if (message.length > 5000) {
      return res.status(400).json({ message: 'Message too long (max 5000 characters)' });
    }

    // If user (non-admin) sending message, find an admin to send to
    let finalReceiverId = receiverId;
    if (!isAdmin && !receiverId) {
      const adminUser = await User.findOne({ role: 'admin' });
      if (adminUser) {
        finalReceiverId = adminUser._id;
      }
    }

    // If admin is sending to a specific user, verify the user exists
    if (isAdmin && receiverId) {
      const targetUser = await User.findById(receiverId);
      if (!targetUser) {
        return res.status(404).json({ message: 'Target user not found' });
      }
    }

    const chatMsg = await ChatMessage.create({
      senderId: req.user._id,
      senderName: req.user.name,
      senderRole: req.user.role,
      receiverId: finalReceiverId || null,
      message: message.trim()
    });

    const io = req.app.get('io');
    if (io) {
      io.emit('chat_message', chatMsg);
    }

    res.status(201).json(chatMsg);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getChatUsers = async (req, res) => {
  try {
    // Return all non-admin users for admin chat list
    const users = await User.find({ role: 'user' }).select('name email city status avatarUrl');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getChatWithUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.user._id;
    const isAdmin = req.user.role === 'admin';

    // For admin: get messages between admin and specific user
    // For user: get messages between user and admin
    let query;
    if (isAdmin) {
      query = {
        $or: [
          { senderId: currentUserId, receiverId: userId },
          { senderId: userId, receiverId: currentUserId }
        ]
      };
    } else {
      // Regular users only chat with admin
      query = {
        $or: [
          { senderId: currentUserId, receiverId: { $exists: false } },
          { senderId: currentUserId, receiverId: null },
          { senderId: { $exists: false }, receiverId: currentUserId },
          { senderId: null, receiverId: currentUserId }
        ]
      };
    }

    const messages = await ChatMessage.find(query).sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
