const express = require("express");
const path = require("path");
const apiControllers = require("./controllers/api/controllers");
const websiteControllers = require("./controllers/website/controllers");
const isAuthenticated = require("./utils/website/isAuthenticated");
const isAdmin = require("./utils/website/isAdmin");
const session = require("express-session");
const sequelize = require('./models').sequelize;
const { Game } = require("./models");

const app = express();
const port = 80;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
   secret: 'SeNh4UlTr4S3cr3Ta',
   saveUninitialized: true,
   resave: false,
   cookie: {
      secure: false,
      httpOnly: true,
      maxAge: 1000 * 60 * 60
   }
}));

// Api
app.use("/api/categories", apiControllers.categories);
app.use("/api/favorites", apiControllers.favorites);
app.use("/api/games", apiControllers.games);
app.use("/api/requests", apiControllers.requests);
app.use("/api/users", apiControllers.users);
app.use("/api/auth", apiControllers.auth);

// Admin
app.use("/admin", websiteControllers.admin);

// Profile
app.use("/profile", websiteControllers.profile);

// Website
app.use(express.static("public"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/games", websiteControllers.games);
app.use("/game", websiteControllers.game);

app.get("/login", async (req, res) => {
   res.render("login", { isAuthenticated: await isAuthenticated(req), isAdmin: await isAdmin(req) });
});

app.get("/signup", async (req, res) => {
   res.render("signup", { isAuthenticated: await isAuthenticated(req), isAdmin: await isAdmin(req) });
});

app.get("/", async (req, res) => {
   const randomGames = await Game.findAll({
      order: sequelize.random(),
      limit: 4,
   });

   const gamesData = randomGames.map(game => game.dataValues);

   res.render("index", {
      games: gamesData,
      isAuthenticated: await isAuthenticated(req),
      isAdmin: await isAdmin(req)
   });
});

app.use(async (req, res) => {
   res.status(404).render("unknown", { isAuthenticated: await isAuthenticated(req), isAdmin: await isAdmin(req) });
});

app.listen(port, () => {
   console.log(`Server running on port ${port}`);
});
