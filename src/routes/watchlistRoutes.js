import express from "express";
import {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  updateWatchlistItem,
} from "../controllers/watchlistController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { addToWatchlistSchema } from "../validators/watchlistValidators.js";

const router = express.Router();

router.use(authMiddleware);

// {{BaseURL}}/watchlist
router.get("/", getWatchlist);

router.post("/", validateRequest(addToWatchlistSchema), addToWatchlist);

// {{BaseURL}}/watchlist/:id
router.put("/:id", updateWatchlistItem);

// {{BaseURL}}/watchlist/:id
router.delete("/:id", removeFromWatchlist);

export default router;