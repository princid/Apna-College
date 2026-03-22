const Topic = require("../models/Topic");
const Problem = require("../models/Problem");

// Get all topics
const getTopics = async (req, res) => {
	try {
		const topics = await Topic.find().sort({ order: 1 });
		res.json(topics);
	} catch (error) {
		res.status(500).json({ message: "Server error", error: error.message });
	}
};

// Get problems by topic
const getProblemsByTopic = async (req, res) => {
	try {
		const { topicId } = req.params;
		const problems = await Problem.find({ topic: topicId }).sort({
			order: 1,
		});
		res.json(problems);
	} catch (error) {
		res.status(500).json({ message: "Server error", error: error.message });
	}
};

module.exports = { getTopics, getProblemsByTopic };
