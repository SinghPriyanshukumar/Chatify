const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const {
  createGroup,
  getUserGroups,
  getGroupMessages,
  sendGroupMessage
} = require("../controllers/groupController");

router.post("/create", auth, createGroup);
router.get("/my-groups", auth, getUserGroups);
router.get("/messages/:groupId", auth, getGroupMessages);
router.post("/message", auth, sendGroupMessage);

module.exports = router;