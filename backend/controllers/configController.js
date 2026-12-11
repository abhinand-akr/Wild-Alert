import Config from '../models/Config.js';

// Whitelist of allowed config keys for security
const ALLOWED_CONFIG_KEYS = [
  'detectionApiUrl',
  'maxVideoSize',
  'confidenceThreshold',
  'maxFramesToProcess'
];

export const getConfig = async (req, res) => {
  try {
    const configs = await Config.find({});
    res.json(configs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateConfig = async (req, res) => {
  try {
    const { key, value } = req.body;

    if (!key || !value) {
      return res.status(400).json({ message: 'Key and value are required' });
    }

    if (!ALLOWED_CONFIG_KEYS.includes(key)) {
      return res.status(400).json({ message: 'Invalid config key' });
    }

    // Validate specific keys
    if (key === 'detectionApiUrl' && !value.startsWith('http')) {
      return res.status(400).json({ message: 'Detection API URL must be a valid HTTP/HTTPS URL' });
    }

    if (key === 'maxVideoSize') {
      const size = parseInt(value, 10);
      if (isNaN(size) || size < 1 || size > 500) {
        return res.status(400).json({ message: 'Max video size must be a number between 1 and 500 MB' });
      }
    }

    if (key === 'confidenceThreshold') {
      const threshold = parseFloat(value);
      if (isNaN(threshold) || threshold < 0.1 || threshold > 1.0) {
        return res.status(400).json({ message: 'Confidence threshold must be a number between 0.1 and 1.0' });
      }
    }

    if (key === 'maxFramesToProcess') {
      const frames = parseInt(value, 10);
      if (isNaN(frames) || frames < 1 || frames > 100) {
        return res.status(400).json({ message: 'Max frames must be a number between 1 and 100' });
      }
    }

    let config = await Config.findOne({ key });
    if (config) {
      config.value = value;
      await config.save();
    } else {
      config = await Config.create({ key, value });
    }
    res.json(config);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getConfigByKey = async (req, res) => {
  try {
    const { key } = req.params;

    if (!ALLOWED_CONFIG_KEYS.includes(key)) {
      return res.status(400).json({ message: 'Invalid config key' });
    }

    const config = await Config.findOne({ key });
    if (!config) {
      return res.status(404).json({ message: 'Config not found' });
    }
    res.json(config);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
