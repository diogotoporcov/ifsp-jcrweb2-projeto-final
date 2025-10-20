const { Router } = require("express");
const fetchGame = require("../../utils/website/fetchGame");
const fetchFavorite = require("../../utils/website/fetchFavorite");
const isAuthenticated = require("../../utils/website/isAuthenticated");
const isAdmin = require("../../utils/website/isAdmin");

const router = Router();

router.get("/:gameId", async (req, res) => {
    const { gameId } = req.params;
    const game = await fetchGame(gameId);

    const isFavorited = !!await fetchFavorite(req.session.userId, gameId);

    if (!game) {
        res.render("unknown", { isAuthenticated: await isAuthenticated(req), isAdmin: await isAdmin(req), id: gameId });
        return;
    }

    res.render("game", {
        isAuthenticated: await isAuthenticated(req),
        isAdmin: await isAdmin(req),
        isFavorited,
        userId: req.session.userId,
        ...game
    });
});

module.exports = router;