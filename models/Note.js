const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  priority: { type: String, required: true } // ✅ Added field
}, { timestamps: true });

module.exports = mongoose.model('Note', NoteSchema);