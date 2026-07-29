const express = require('express')
const router = express.Router();
const Poll = require('../models/Poll.model.js');

//GET /api/polls - get all polls, new first
router.get('/', async(req, res) => {
    try {
        const polls = await Poll.find().sort({ createdAt: -1 });
        res.json(polls);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message })
    }
})

//POST /api/polls - create new poll
router.post('/', async(req, res) => {
    try {
        const { question, options } = req.body;
        if (!question || !options || options.length < 2) {
            return res.status(400).json({ message: "Question and at least 2 options required" })
        }
        const formattedOptions = options.map((opt) => ({
            text: opt.text,
            votes: 0
        }))

        const poll = new Poll({ question, options: formattedOptions });
        await poll.save();
        res.status(201).json(poll);

    } catch (error) {
        res.status(500).json({ message: "Server Error white creating", error: error.message })
    }
})

//GET /api/polls/:id - single poll
router.get('/:id', async(req, res) => {
    try {
        const poll = await Poll.findById(req.params.id);
        if (!poll)  return res.status(404).json({ message: "Poll Not Find with this ID" });
    
        res.json(poll);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message })
    }
})

//POST /api/polls/:id/vote - Submit vote 

router.post('/:id/vote', async(req, res) => {
    try {
        const { optionsIndex } = req.body;
        const poll = await Poll.findById(req.params.id);
        if (!poll) return res.status(404).json({ message: "Poll Not Find with this ID" });
        if (optionsIndex < 0 || optionsIndex >= poll.options.length) {
            return res.status(400).json({ message: "Inavalid Option" });
        }

        poll.options[optionsIndex].votes += 1;
        poll.totalVotes += 1;
        await poll.save();
        res.json(poll);

    } catch (error) {
        res.status(500).json({ message: "Server Error white creating", error: error.message })
    }
});

//POST /api/polls/:id/DeleteVote - Delete vote 

router.delete("/:id", async (req, res) => {
  try {
    const poll = await Poll.findByIdAndDelete(req.params.id);

    if (!poll) {
      return res.status(404).json({
        message: "Poll not found",
      });
    }

    res.json({
      success: true,
      message: "Poll deleted successfully",
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

module.exports = router;