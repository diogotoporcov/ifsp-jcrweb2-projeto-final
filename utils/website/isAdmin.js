const { User } = require("../../models");

const isAdmin = async (req) => {
    try {
        const sessionId = req.session.userId;

        const user = sessionId ? await User.findByPk(sessionId) : null;
        if (!user || user.role !== 'admin') {
            return false;
        }

        req.user = user;
        return true;
    } catch (error) {
        console.error("Error checking user role:", error);
        return false;
    }
};

module.exports = isAdmin;
