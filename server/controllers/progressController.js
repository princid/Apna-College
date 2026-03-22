const Progress = require("../models/Progress");

// Get all progress for the logged-in user
const getProgress = async (req, res) => {
	try {
		const progress = await Progress.find({ user: req.userId });

		// Return as a map: { problemId: true/false }
		const progressMap = {};
		progress.forEach((p) => {
			progressMap[p.problem.toString()] = p.completed;
		});

		res.json(progressMap);
	} catch (error) {
		res.status(500).json({ message: "Server error", error: error.message });
	}
};

// Update progress for a problem
const updateProgress = async (req, res) => {
	try {
		const { problemId, completed } = req.body;

		const progress = await Progress.findOneAndUpdate(
			{ user: req.userId, problem: problemId },
			{ completed },
			{ upsert: true, new: true },
		);

		res.json(progress);
	} catch (error) {
		res.status(500).json({ message: "Server error", error: error.message });
	}
};

module.exports = { getProgress, updateProgress };
