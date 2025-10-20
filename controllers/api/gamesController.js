const { Router } = require("express");
const { Game, Category } = require("../../models");
const { Op } = require("sequelize");
const { Sequelize } = require("sequelize");

const router = Router();

router.get("/", async (req, res) => {
    try {
        const { title, category, sort, order } = req.query;

        const filter = {};

        if (title) {
            filter.title = Sequelize.where(
                Sequelize.fn("LOWER", Sequelize.col("title")),
                {
                    [Op.like]: `%${title.toLowerCase()}%`,
                }
            );
        }
        if (category) {
            filter.categoryId = category;
        }

        const orderBy = [];
        if (sort) {
            if (sort === "releaseDate") {
                orderBy.push(["releaseDate", "ASC"]);
            } else if (sort === "title") {
                orderBy.push(["title", "ASC"]);
            }
        }

        console.log(orderBy);

        const games = await Game.findAll({
            where: filter,
            order: orderBy.length > 0 ? orderBy : undefined,
            include: [
                {
                    model: Category,
                    as: "category",
                    attributes: ["id", "name"],
                },
            ],
            attributes: { exclude: ["categoryId"] },
        });

        return res.json(games);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});



router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const game = await Game.findOne({
            where: { id },
            include: [{
                model: Category,
                as: 'category',
                attributes: ['id', 'name'],
            }],
            attributes: { exclude: ['categoryId'] },
        });

        if (!game) {
            return res.status(404).json({ error: 'Game not found' });
        }

        return res.json(game);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to fetch game' });
    }
});



router.post("/", async (req, res) => {
    try {
        const { title, description, category, releaseDate, coverUrl, downloadUrl } = req.body;

        const newGame = await Game.create({
            title,
            description,
            categoryId: category,
            releaseDate,
            coverUrl,
            downloadUrl
        });

        return res.status(201).json(newGame);
    } catch (error) {
        return res.status(500).json({ error: "Failed to create game!" });
    }
});

router.patch("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, category, releaseDate, status, gameCover } = req.body;

        const game = await Game.findByPk(id);
        if (!game) {
            return res.status(404).json({ error: "Game not found" });
        }

        await game.update({
            title,
            description,
            categoryId: category,
            releaseDate,
            status,
            gameCover,
        });

        return res.json(game);
    } catch (error) {
        return res.status(500).json({ error: "Failed to update game" });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const game = await Game.findByPk(id);
        if (!game) {
            return res.status(404).json({ error: "Game not found" });
        }

        await Favorite.destroy({
            where: {
                gameId: id,
            },
        });

        await game.destroy();

        return res.status(204).send();
    } catch (error) {
        return res.status(500).json({ error: "Failed to delete game" });
    }
});


module.exports = router;
