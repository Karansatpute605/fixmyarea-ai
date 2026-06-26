const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    default: 'General'
  },
  status: {
    type: String,
    default: 'Pending'
  },
  location: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Issue', issueSchema);