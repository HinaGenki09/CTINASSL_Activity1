
const express = require('express');

const router = express.Router();

const protect = require('../middleware/authMiddleware');
const { getProfile } = require('../controller/userController');

const {
    getUsers,
    createUser,
    getUser,
    updateUser,
    deleteUser,
    registerUser,
    loginUser
} = require('../controller/userController');

router.post('/register', registerUser);
router.post('/login', loginUser);

router.get('/', getUsers);
router.post('/', createUser);
router.get('/:id', getUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);
router.get('/profile', protect, getProfile);

module.exports = router;
