const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
  projectId: String,
  files: Object,
});

module.exports = mongoose.model("Project", ProjectSchema);