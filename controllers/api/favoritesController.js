const { Router } = require("express");
const { Favorite, Game } = require("../../models");
const router = Router();

router.get("/:userId", async (req, res) => {
    try {
        const favorites = await Favorite.findAll({
            where: { userId: req.params.userId },
            attributes: ['gameId'],
        });

        const gameIds = favorites.map(favorite => favorite.gameId);

        return res.status(200).json(gameIds);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch favorite game IDs' });
    }
});

router.get("/:userId/:gameId", async (req, res) => {
    try {
        const favorite = await Favorite.findOne({
            where: {
                userId: req.params.userId,
                gameId: req.params.gameId
            },
            attributes: ['gameId'],
        });

        if (!favorite) {
            return res.status(404).json({ error: 'Favorite game not found for this user' });
        }

        return res.status(200).json(favorite.gameId);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch favorite game' });
    }
});

router.post("/:userId/:gameId", async (req, res) => {
    try {
        const userId = req.params.userId;
        const gameId = req.params.gameId;

        const game = await Game.findByPk(gameId);
        if (!game) {
            return res.status(404).json({ error: 'Game not found' });
        }

        const existingFavorite = await Favorite.findOne({
            where: { userId, gameId }
        });

        if (existingFavorite) {
            return res.status(400).json({ message: 'Game is already in favorites' });
        }

        await Favorite.create({ userId, gameId });

        return res.status(201).json({ message: 'Game added to favorites' });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ error: 'Failed to add game to favorites' });
    }
});

router.delete("/:userId/:gameId", async (req, res) => {
    try {
        const userId = req.params.userId;
        const gameId = req.params.gameId;

        const favorite = await Favorite.findOne({
            where: { userId, gameId }
        });

        if (!favorite) {
            return res.status(404).json({ error: 'Game not found in favorites' });
        }

        await favorite.destroy();

        return res.status(200).json({ message: 'Game removed from favorites' });
    } catch (error) {
        return res.status(500).json({ error: 'Failed to remove game from favorites' });
    }
});

module.exports = router;
