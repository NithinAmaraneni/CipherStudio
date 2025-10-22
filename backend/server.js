const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Project = require("./models/Project");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/cipherstudio");

app.post("/api/save", async (req, res) => {
  const { projectId, files } = req.body;
  await Project.findOneAndUpdate({ projectId }, { files }, { upsert: true });
  res.json({ message: "Saved" });
});

app.get("/api/load/:id", async (req, res) => {
  const data = await Project.findOne({ projectId: req.params.id });
  res.json(data);
});

app.listen(5000, () => console.log("Backend running on port 5000"));