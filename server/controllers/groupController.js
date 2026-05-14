const Group = require("../models/group");

exports.createGroup = async (req, res) => {
  try {
    const { groupName, members } = req.body;

    const group = await Group.create({
      groupName,
      members: [...members, req.user._id],
      admin: req.user._id
    });

    res.status(201).json(group);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getUserGroups = async (req, res) => {
  try {
    const groups = await Group.find({
      members: req.user._id
    });

    res.json(groups);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.removeMember = async (req, res) => {
  try {
    const { groupId, userId } = req.body;

    const group = await Group.findByIdAndUpdate(
      groupId,
      {
        $pull: {
          members: userId
        }
      },
      { new: true }
    );

    res.json(group);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const Message = require("../models/Message");

exports.getGroupMessages = async (req, res) => {
  try {
    const { groupId } = req.params;
    const messages = await Message.find({ groupId, isGroupMessage: true }).populate('senderId', 'username').sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.sendGroupMessage = async (req, res) => {
  try {
    const { groupId, text } = req.body;
    const senderId = req.user.id || req.user._id;

    const message = await Message.create({
      groupId,
      isGroupMessage: true,
      senderId,
      text
    });
    
    await message.populate('senderId', 'username');

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
