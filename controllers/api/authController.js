const { Router } = require('express');
const { User } = require('../../models');
const bcrypt = require('bcrypt');

const router = Router();

router.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: 'Email already in use' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({ name, email, password: hashedPassword });

        const userResponse = newUser.toJSON();
        delete userResponse.password;

        req.session.userId = newUser.id;
        req.session.email = newUser.email;

        return res.status(201).json(userResponse);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to create user' });
    }
});

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const userResponse = user.toJSON();
        delete userResponse.password;

        req.session.userId = user.id;
        req.session.email = user.email;

        return res.status(200).json(userResponse);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to log in' });
    }
});

router.post("/logout", (req, res) => {
    try {
        req.session.destroy((err) => {
            if (err) {
                return res.status(500).json({ error: 'Failed to log out' });
            }

            res.clearCookie("connect.sid"); // This is the default name for session cookie
            return res.status(200).json({ message: 'Logged out successfully' });
        });
    } catch (error) {
        return res.status(500).json({ error: 'Error during logout' });
    }
});


module.exports = router;