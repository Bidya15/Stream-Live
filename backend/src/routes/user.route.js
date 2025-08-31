import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import {
  acceptFriendRequest,
  getFriendRequests,
  getOutgoingFriendReqs,
  getMyFriends,
  getRecommendedUsers,
  sendFriendReqs,
} from "../controllers/user.controller.js";

const router = express.Router();

// apply auth middleware to all routes
router.use(protectRoute);

router.get("/", getRecommendedUsers);
router.get("/recommended", getRecommendedUsers);
router.get("/friend", getMyFriends);

router.post("/friend-request/:id", sendFriendReqs);
router.put("/friend-request/:id/accept", acceptFriendRequest);

router.get("/friend-request", getFriendRequests);
router.get("/outgoing-friend-requests", getOutgoingFriendReqs);

export default router;
