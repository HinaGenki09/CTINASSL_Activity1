
const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const createToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );
};

// Register user
const registerUser = async (request, response) => {
    try {
        const { name, email, password, course, section } = request.body;

        if (!name || !email || !password || !course || !section) {
            return response.status(400).json({
                message: 'Please complete all fields.'
            });
        }

        if (password.length < 8) {
            return response.status(400).json({
                message: 'Password must be at least 8 characters.'
            });
        }

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return response.status(409).json({
                message: 'Email is already registered.'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            course,
            section
        });

        const token = createToken(user._id);

        response.status(201).json({
            message: 'Account created successfully.',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                course: user.course,
                section: user.section
            }
        });
    } catch (error) {
        response.status(400).json({ message: error.message });
    }
};

// Login user
const loginUser = async (request, response) => {
    try {
        const { email, password } = request.body;

        if (!email || !password) {
            return response.status(400).json({
                message: 'Please enter your email and password.'
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select('+password');

        if (!user) {
            return response.status(401).json({
                message: 'Invalid email or password.'
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return response.status(401).json({
                message: 'Invalid email or password.'
            });
        }

        const token = createToken(user._id);

        response.status(200).json({
            message: 'Login successful.',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                course: user.course,
                section: user.section
            }
        });
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

// Get all users
const getUsers = async (request, response) => {
    try {
        const users = await User.find();
        response.status(200).json(users);
    } catch (error) {
        response.status(500).json({ message: error.message });
    }
};

// Add a user
const createUser = registerUser;

// Get one user
const getUser = async (request, response) => {
    try {
        const user = await User.findById(request.params.id);

        if (!user) {
            return response.status(404).json({
                message: 'User not found'
            });
        }

        response.status(200).json(user);
    } catch (error) {
        response.status(400).json({ message: error.message });
    }
};

// Update a user
const updateUser = async (request, response) => {
    try {
        const { name, email, course, section } = request.body;

        const updates = {};
        if (name !== undefined) updates.name = name;
        if (email !== undefined) updates.email = email;
        if (course !== undefined) updates.course = course;
        if (section !== undefined) updates.section = section;

        const user = await User.findByIdAndUpdate(
            request.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!user) {
            return response.status(404).json({
                message: 'User not found'
            });
        }

        response.status(200).json(user);
    } catch (error) {
        response.status(400).json({ message: error.message });
    }
};

// Delete a user
const deleteUser = async (request, response) => {
    try {
        const user = await User.findByIdAndDelete(request.params.id);

        if (!user) {
            return response.status(404).json({
                message: 'User not found'
            });
        }

        response.status(200).json({
            message: 'User deleted successfully'
        });
    } catch (error) {
        response.status(400).json({ message: error.message });
    }
};


const getProfile = async (request, response) => {
    try {
        response.status(200).json({
            id: request.user._id,
            name: request.user.name,
            email: request.user.email,
            course: request.user.course,
            section: request.user.section
        });
    } catch (error) {
        response.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getUsers,
    createUser,
    getUser,
    updateUser,
    deleteUser,
    registerUser,
    loginUser,
    getProfile
};
