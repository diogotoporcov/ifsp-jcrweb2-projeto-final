const { Router } = require("express");
const fetchGames = require("../../utils/website/fetchGames");
const fetchCategories = require("../../utils/website/fetchCategories");
const fetchFavorites = require("../../utils/website/fetchFavorites");
const isAuthenticated = require("../../utils/website/isAuthenticated");
const isAdmin = require("../../utils/website/isAdmin");

const router = Router();

const amountPerPage = 4 * 5;

router.get('/games', (req, res) => {
    res.redirect(301, '/games/');
});

router.get("/request", async (req, res) => {
    res.render("request", { isAuthenticated: await isAuthenticated(req), isAdmin: await isAdmin(req) });
});

router.get("/:page?", async (req, res) => {
    const { title, category, sort, order, favorites } = req.query;

    const favoritesOnly = favorites === "true";

    let gamesList = await fetchGames(title, category, sort, order);
    const categoriesList = await fetchCategories();

    const favoritesList = await isAuthenticated(req) ? await fetchFavorites(req.session.userId) : [];

    const page = parseInt(req.params.page || 1);

    const maxPage = Math.ceil(gamesList.length / amountPerPage);

    if (isNaN(page) || page < 1 || (maxPage !== 0 && page > maxPage)) {
        res.status(404).render("unknown", { isAuthenticated: await isAuthenticated(req), isAdmin: await isAdmin(req) });
        return;
    }

    const queryString = req.url.split('?')[1] || '';


    if (order && order.toLowerCase() === "desc") {
        gamesList.reverse();
    }

    if (favoritesOnly) {
        gamesList = gamesList.filter(game => favoritesList.includes(game.id));
    }

    const slicedGamesList = gamesList.slice((page - 1) * amountPerPage, (page - 1) * amountPerPage + amountPerPage)

    res.render("games", {
        isAuthenticated: await isAuthenticated(req), isAdmin: await isAdmin(req),
        userId: req.session.userId,
        games: slicedGamesList,
        page: page,
        lastPage: maxPage,
        queryString: queryString ? `?${queryString}` : '',
        categories: categoriesList,
        favorites: favoritesList
    });
});


module.exports = router;
