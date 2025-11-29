const express = require('express');
const router = express.Router();
const {addNote , allNotes , editNote , deleteNote} = require('../controllers/noteController');
const authMiddleware = require('../middlewares/authMiddleware');


router.get('/all', authMiddleware, allNotes);


router.post('/add', authMiddleware,  addNote);


router.put('/edit/:id', authMiddleware,  editNote);


router.delete('/delete/:id', authMiddleware,  deleteNote);

module.exports = router;
