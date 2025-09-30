const db = require("../db");

const CardAPI = {
  async insertCard(cardData) {
    console.log("Inserting card data:", cardData);
    try {
      const result = await db.query(
        `INSERT INTO "Carduri"
       (card_number, card_name, exp_mm, exp_yy, cvc) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING *`,
        [
          cardData.number,
          cardData.name,
          cardData.expDate.mm,
          cardData.expDate.yy,
          cardData.cvc,
        ]
      );
      return result.rows[0];
    } catch (err) {
      throw err;
    }
  },
  async getAllCards() {
    try {
      const result = await db.query(
        `SELECT * FROM "Carduri" ORDER BY created_at DESC`
      );
      return result.rows;
    } catch (err) {
      console.error("Database error:", err);
      throw err;
    }
  },
  async deleteCard(id) {
    console.log("Deleting card:", id);
    try {
      const result = await db.query(
        `DELETE FROM "Carduri" WHERE id = $1 RETURNING *`,
        [id]
      );

      if (result.rows.length === 0) {
        throw new Error("Card not found");
      }

      return result.rows[0];
    } catch (err) {
      console.error("Delete card error:", err);
      throw err;
    }
  },
};

module.exports = CardAPI;
