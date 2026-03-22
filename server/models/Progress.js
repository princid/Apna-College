const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema(
	{
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		problem: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "Problem",
			required: true,
		},
		completed: {
			type: Boolean,
			default: false,
		},
	},
	{ timestamps: true },
);

// One progress entry per user per problem
progressSchema.index({ user: 1, problem: 1 }, { unique: true });

module.exports = mongoose.model("Progress", progressSchema);
