const mongoose = require("mongoose");

// Create Person Schema
// Defines structure of documents in the collection
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // name is required
  },
  age: Number,
  favoriteFoods: [String], // array of strings
});

// Create and export Model
module.exports = mongoose.model("Person", personSchema);