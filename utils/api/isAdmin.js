const { User } = require("../../models");

const isAdmin = async (req, res, next) => {
    try {
        const sessionId = req.session.userId;

        const user = sessionId ? await User.findByPk(sessionId) : null;
        if (!user || user.role !== 'admin') {
            return res.status(403).json({ error: 'Forbidden: Admins only' });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(500).json({ error: 'Error checking user role' });
    }
};

module.exports = isAdmin;
