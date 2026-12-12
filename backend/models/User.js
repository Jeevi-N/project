const mongoose = require("mongoose");
const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  department: String
});