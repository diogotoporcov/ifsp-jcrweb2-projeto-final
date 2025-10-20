const { Router } = require('express');
const { User } = require('../../models');
const bcrypt = require('bcrypt');

const router = Router();

router.get("/", async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] },
        });
        return res.json(users);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch users' });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findOne({
            where: { id },
            attributes: { exclude: ["password"] },
        });

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        return res.json(user);
    } catch (error) {
        return res.status(500).json({ error: "Failed to fetch user" });
    }
});

router.patch("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, password } = req.body;

        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        if (password) {
            user.password = await bcrypt.hash(password, 10);
        }

        const updates = {};
        if (name) updates.name = name;
        if (email) updates.email = email;
        if (password) updates.password = user.password;

        await user.update(updates);

        const userResponse = user.toJSON();
        delete userResponse.password;

        return res.json(userResponse);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: "Failed to update user" });
    }
});


// DELETE a user
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        await Favorite.destroy({
            where: {
                userId: id,
            },
        });

        await user.destroy();

        return res.status(204).send();
    } catch (error) {
        return res.status(500).json({ error: 'Failed to delete user' });
    }
});


module.exports = router;
