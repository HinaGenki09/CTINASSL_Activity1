
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const protect = async (request, response, next) => {
    let token;

    try {
        if (
            request.headers.authorization &&
            request.headers.authorization.startsWith('Bearer ')
        ) {
            token = request.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return response.status(401).json({
                message: 'Not authorized. Please log in.'
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id);

        if (!user) {
            return response.status(401).json({
                message: 'User not found.'
            });
        }

        request.user = user;
        next();

    } catch (error) {
        return response.status(401).json({
            message: 'Invalid or expired token.'
        });
    }
};

module.exports = protect;
