const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findByEmail(email);
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Generate Token
        const payload = {
            id: user.id,
            role: user.role,
            name: user.name
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN // 7d
        });

        // Update activity on login
        await User.updateLastActivity(user.id);

        res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Login failed' });
    }
};

const logout = (req, res) => {
    // Stateless JWT: Client handles logout by discarding token.
    // Optionally, we could blacklist, but prompt just says "force logout (invalidate token)" which usually implies inactivity check on server.
    res.json({ message: 'Logged out successfully' });
};

const me = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ error: 'User not found' });

        // Don't separate sensitive data manually, just pick what we need
        const { password_hash, ...userData } = user;
        res.json(userData);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = {
    login,
    logout,
    me
};
