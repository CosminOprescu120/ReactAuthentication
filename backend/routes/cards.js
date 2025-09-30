const express = require("express");
const router = express.Router();
const CardAPI = require("../api/CardAPI");
const {
  authenticateToken,
  authenticateRole,
} = require("../middleware/authentication");

router.get("/", authenticateToken, authenticateRole, async (req, res) => {
  try {
    console.log("User accessing cards:", req.user.username);
    const allCards = await CardAPI.getAllCards();
    res.json(allCards);
  } catch (error) {
    console.error("Error fetching cards:", error);
    res.status(500).json({ error: "Failed to fetch cards" });
  }
});

router.post("/", async (req, res) => {
  try {
    const newCard = await CardAPI.insertCard(req.body);
    res.status(201).json(newCard);
  } catch (error) {
    res.status(500).json({ error: "Failed to save card" });
  }
});
router.delete("/:id", authenticateToken, authenticateRole, async (req, res) => {
  try {
    const deletedCard = await CardAPI.deleteCard(req.params.id);
    res.json({
      message: "Card deleted successfully",
      deletedCard: deletedCard,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete card" });
  }
});
module.exports = router;
