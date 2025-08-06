const mongoose = require('mongoose');

// Bug 31: Schema definition with issues
const taskSchema = new mongoose.Schema({
  // Bug 32: No validation on required fields
  title: String,
  description: String,
  // Bug 33: Status field with typo in enum values
  status: {
    type: String,
    enum: ['pendign', 'in-progres', 'completed'],
    default: 'pendign'
  },
  // Bug 34: Priority as string instead of number
  priority: String,
  // Bug 35: Date field not properly configured
  dueDate: String,
  // Bug 36: Missing timestamps option
  createdAt: Date,
  // Bug 37: Reference to non-existent User model
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
});

// Bug 38: Index on wrong field
taskSchema.index({ descripion: 1 });

// Bug 39: Pre-save hook with error
taskSchema.pre('save', function(next) {
  // Bug 40: This will cause error - createdAt might not exist
  this.createdAt = this.createdAt.toISOString();
  next();
});

module.exports = mongoose.model('Task', taskSchema);