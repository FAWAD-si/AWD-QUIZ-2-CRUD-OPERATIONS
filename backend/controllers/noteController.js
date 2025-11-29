const notes = require("../models/notesModel");

// Get all notes for the logged-in user
const allNotes = async (req, res) => {
  try {
    const allNotes = await notes.find({ user: req.user._id });
    return res.status(200).json(allNotes);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Add a new note for the logged-in user
const addNote = async (req, res) => {
  try {
    const { heading, description } = req.body;
    const newNote = new notes({
      heading,
      description,
      user: req.user._id
    });
    await newNote.save();
    return res.status(201).json({
      message: "Note added successfully",
      newNote
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Edit a note belonging to the logged-in user
const editNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { heading, description } = req.body;

    const note = await notes.findOne({ _id: id, user: req.user._id });
    if (!note) {
      return res.status(404).json({ message: "Note not found or unauthorized" });
    }

    note.heading = heading;
    note.description = description;
    await note.save();

    return res.status(200).json({ message: "Note updated successfully", note });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Delete a note belonging to the logged-in user
const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    const note = await notes.findOneAndDelete({ _id: id, user: req.user._id });
    if (!note) {
      return res.status(404).json({ message: "Note not found or unauthorized" });
    }

    return res.status(200).json({ message: "Note deleted successfully", note });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { addNote, allNotes, editNote, deleteNote };
