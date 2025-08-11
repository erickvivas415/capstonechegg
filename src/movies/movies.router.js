const router = require("express").Router();
const controller = require("./movies.controller");
const methodNotAllowed = require("../errors/methodNotAllowed");

const reviewsRouter = require("../reviews/reviews.router");
//const theatersRouter = require("../theaters/theaters.router");

// TODO: Add your routes here
router.route("/")
  .get(controller.list)
  .all(methodNotAllowed);

// Route to get a specific movie by ID
router.route("/:movieId")
  .get(controller.read)
  .all(methodNotAllowed);

// Nested routes
router.use("/:movieId/reviews", reviewsRouter);
router.route("/:movieId/theaters")
  .get(controller.listTheaters)
  .all(methodNotAllowed);

module.exports = router;
