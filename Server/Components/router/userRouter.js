
const express = require('express');

const router = express.Router();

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

module.exports = router;
