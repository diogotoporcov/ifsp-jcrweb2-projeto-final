const { User } = require("../../models");

const isAuthenticated = async (req, res, next) => {
    try {
        const sessionId = req.session.userId;
        console.log(sessionId);

        if (!sessionId) {
            return res.status(401).json({ error: "Unauthorized: Not logged in" });
        }

        const user = await User.findByPk(sessionId);
        if (!user) {
            return res.status(401).json({ error: "Unauthorized: User does not exist" });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error("Error in isAuthenticated middleware:", error); // Log error for debugging
        return res.status(500).json({ error: "An error occurred during authentication" });
    }
};

module.exports = isAuthenticated;
