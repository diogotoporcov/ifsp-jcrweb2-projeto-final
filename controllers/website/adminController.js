const { Router } = require("express");
const isAdmin = require("../../utils/website/isAdmin");
const isAuthenticated = require("../../utils/website/isAuthenticated");
const fetchGame = require("../../utils/website/fetchGame");
const fetchCategory = require("../../utils/website/fetchCategory");
const fetchRequests = require("../../utils/website/fetchRequests");
const fetchCategories = require("../../utils/website/fetchCategories");

const router = Router();

router.get("/requests", async (req, res) => {
    if (!await isAdmin(req)) {
        res.render("unknown", { isAuthenticated: await isAuthenticated(req), isAdmin: await isAdmin(req) })
        return;
    }

    const requestsList = await fetchRequests();
    const { PENDING, ACCEPTED, REJECTED } = requestsList.reduce((acc, request) => {
        acc[request.status] = [...(acc[request.status] || []), request];
        return acc;
    }, {});

    const pendingList = PENDING || [];
    const acceptedList = ACCEPTED || [];
    const rejectedList = REJECTED || [];

    res.render("admin/requests", {
        isAuthenticated: await isAuthenticated(req),
        isAdmin: await isAdmin(req),
        id: 10,
        pending: pendingList,
        accepted: acceptedList,
        rejected: rejectedList
    });
});

router.get("/games/new", async (req, res) => {
    if (!await isAdmin(req)) {
        res.render("unknown", { isAuthenticated: await isAuthenticated(req), isAdmin: await isAdmin(req) })
        return;
    }

    const title = req.query.title;
    const requestId = req.query.requestId;
    const categoriesList = await fetchCategories();

    res.render("admin/createGame", {
        categories: categoriesList,
        title: title || "",
        requestId: requestId,
        isAuthenticated: await isAuthenticated(req),
        isAdmin: await isAdmin(req)
    });
});

router.get("/games/edit/:id", async (req, res) => {
    if (!await isAdmin(req)) {
        res.render("unknown", { isAuthenticated: await isAuthenticated(req), isAdmin: await isAdmin(req) })
        return;
    }

    const { id } = req.params;
    const game = await fetchGame(id);

    if (!game) {
        res.redirect("/");
        return;
    }

    const categoriesList = await fetchCategories();

    res.render("admin/editGame", {
        ...game,
        categories: categoriesList,
        isAuthenticated: await isAuthenticated(req),
        isAdmin: await isAdmin(req)
    });
});


router.get("/categories/new", async (req, res) => {
    if (!await isAdmin(req)) {
        res.render("unknown", { isAuthenticated: await isAuthenticated(req), isAdmin: await isAdmin(req) })
        return;
    }

    res.render("admin/createCategory", {
        isAuthenticated: await isAuthenticated(req),
        isAdmin: await isAdmin(req)
    });
});

router.get("/categories/edit/", async (req, res) => {
    if (!await isAdmin(req)) {
        res.render("unknown", { isAuthenticated: await isAuthenticated(req), isAdmin: await isAdmin(req) })
        return;
    }

    const categoriesList = await fetchCategories();

    res.render("admin/editCategories", {
        categories: categoriesList,
        isAuthenticated: await isAuthenticated(req),
        isAdmin: await isAdmin(req)
    });
});

router.get("/categories/edit/:id", async (req, res) => {
    if (!await isAdmin(req)) {
        res.render("unknown", { isAuthenticated: await isAuthenticated(req), isAdmin: await isAdmin(req) })
        return;
    }

    const { id } = req.params;
    const category = await fetchCategory(id);

    if (!category) {
        res.redirect("/");
        return;
    }

    res.render("admin/editCategory", {
        ...category,
        isAuthenticated: await isAuthenticated(req),
        isAdmin: await isAdmin(req)
    });
});

module.exports = router;