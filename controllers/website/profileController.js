const { Router } = require("express");
const isAuthenticated = require("../../utils/website/isAuthenticated");
const isAdmin = require("../../utils/website/isAdmin");
const fetchProfile = require("../../utils/website/fetchProfile");
const fetchFavorites = require("../../utils/website/fetchFavorites");
const fetchGame = require("../../utils/website/fetchGame");

const router = Router();

router.get("/", async (req, res) => {
    const userId = req.session.userId;

    if (!userId) {
        res.render("unknown", { isAuthenticated: false, isAdmin: false });
    }

    res.redirect(`/profile/${userId}`);
});

router.get("/edit", async (req, res) => {
    const userId = req.session.userId;

    if (!userId) {
        res.render("unknown", { isAuthenticated: false, isAdmin: false });
    }

    res.redirect(`/profile/${userId}/edit`);
});


router.get("/:id", async (req, res) => {
    const { id } = req.params;
    const currentUser = await fetchProfile(req.session.userId);
    const user = await fetchProfile(id);

    console.log(currentUser);
    console.log(user);

    const favoriteGamesIds = await fetchFavorites(id);
    let favoriteGames = await Promise.all(
        favoriteGamesIds.map(favoriteGameId => fetchGame(favoriteGameId))
    ).then(games => games.filter(game => game !== null));

    res.render("profile", {
        currentUser,
        user,
        favoriteGames,
        isAuthenticated: await isAuthenticated(req),
        isAdmin: await isAdmin(req),
    });
});

router.get("/:id/edit", async (req, res) => {
    const { id } = req.params;
    const user = await fetchProfile(id);

    res.render("editProfile", {
        ...user,
        isAuthenticated: await isAuthenticated(req),
        isAdmin: await isAdmin(req),
    });
});

module.exports = router;
