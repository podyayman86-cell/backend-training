const router = require("express").Router();
const controller = require("../controllers/book.controller");


//TODO: Add the missing endpoints.
router.get("/", controller.getAll);
router.get("/:id", controller.getOne);
router.post("/", controller.createBook);
router.put("/:id", controller.updateAllBook);
router.patch("/:id", controller.updatepartialBook);
router.delete("/:id", controller.deleteBook);

module.exports = router;
