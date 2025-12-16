const router = require("express").Router();
const { auth, adminOnly } = require("../middleware/auth");
const adminController = require("../controllers/adminController");

// All admin routes must pass through auth + adminOnly
router.use(auth, adminOnly);

// User management
router.get("/users", adminController.getAllUsers);
router.put("/users/:id/block", adminController.blockUser);
router.put("/users/:id/unblock", adminController.unblockUser);

// Book management
router.post("/books", adminController.addBook);
router.delete("/books/:id", adminController.deleteBook);

// Rental management
router.get("/rentals", adminController.getAllRentals);

module.exports = router;
