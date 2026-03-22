const mongoose = require("mongoose");

const problemSchema = new mongoose.Schema(
	{
		title: {
			type: String,
			required: true,
			trim: true,
		},
		topic: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Topic",
			required: true,
		},
		difficulty: {
			type: String,
			enum: ["Easy", "Medium", "Hard"],
			required: true,
		},
		youtubeLink: {
			type: String,
			default: "",
		},
		leetcodeLink: {
			type: String,
			default: "",
		},
		articleLink: {
			type: String,
			default: "",
		},
		order: {
			type: Number,
			default: 0,
		},
	},
	{ timestamps: true },
);

module.exports = mongoose.model("Problem", problemSchema);
