const express = require('express');
const router = express.Router();
const Issue = require('../models/IssueModel');
const axios = require('axios');

// Gemini AI function
async function getAICategory(title, description) {
  const text = (title + ' ' + description).toLowerCase();
  
  if (text.includes('pothole') || text.includes('road') || text.includes('crack')) return 'Pothole';
  if (text.includes('garbage') || text.includes('waste') || text.includes('trash')) return 'Garbage';
  if (text.includes('light') || text.includes('lamp') || text.includes('street light')) return 'Street Light';
  if (text.includes('water') || text.includes('pipe') || text.includes('supply')) return 'Water Supply';
  if (text.includes('drain') || text.includes('sewage') || text.includes('flood')) return 'Drainage';
  if (text.includes('noise') || text.includes('sound') || text.includes('loud')) return 'Noise';

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{
          parts: [{
            text: `Classify this civic issue into ONE category only.
Categories: Pothole, Garbage, Street Light, Water Supply, Drainage, Noise, Other

Issue Title: ${title}
Description: ${description}

Reply with ONLY the category name, nothing else.`
          }]
        }]
      }
    );
    return response.data.candidates[0].content.parts[0].text.trim();
  } catch (err) {
    console.log('AI Error:', err.message);
    return 'Other';
  }
}

// GET — Saari issues fetch karo
router.get('/', async (req, res) => {
  try {
    const issues = await Issue.find().sort({ createdAt: -1 });
    res.json(issues);
  } catch (err) {
    console.log('GET Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST — Nayi issue submit karo
router.post('/', async (req, res) => {
  try {
    const { title, description, location } = req.body;
    const category = await getAICategory(title, description);

    const newIssue = new Issue({
      title,
      description,
      location,
      category
    });

    const savedIssue = await newIssue.save();
    res.status(201).json(savedIssue);

  } catch (err) {
    console.log('POST Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH — Status update karo
router.patch('/:id', async (req, res) => {
  try {
    const updated = await Issue.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Update failed' });
  }
});

module.exports = router;