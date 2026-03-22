const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Topic = require("../models/Topic");
const Problem = require("../models/Problem");

dotenv.config();

const dsaData = [
	{
		name: "Arrays",
		description: "Problems related to arrays and subarrays",
		order: 1,
		problems: [
			{
				title: "Two Sum",
				difficulty: "Easy",
				youtubeLink: "https://www.youtube.com/watch?v=KLlXCFG5TnA",
				leetcodeLink: "https://leetcode.com/problems/two-sum/",
				articleLink:
					"https://takeuforward.org/data-structure/two-sum-check-if-a-pair-with-given-sum-exists-in-array/",
				order: 1,
			},
			{
				title: "Best Time to Buy and Sell Stock",
				difficulty: "Easy",
				youtubeLink: "https://www.youtube.com/watch?v=1pkOgXD63yU",
				leetcodeLink:
					"https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
				articleLink:
					"https://takeuforward.org/data-structure/stock-buy-and-sell/",
				order: 2,
			},
			{
				title: "Contains Duplicate",
				difficulty: "Easy",
				youtubeLink: "https://www.youtube.com/watch?v=3OamzN90kPg",
				leetcodeLink:
					"https://leetcode.com/problems/contains-duplicate/",
				articleLink:
					"https://takeuforward.org/arrays/contains-duplicate/",
				order: 3,
			},
			{
				title: "Maximum Subarray (Kadane's Algorithm)",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=AHZpyENo7k4",
				leetcodeLink: "https://leetcode.com/problems/maximum-subarray/",
				articleLink:
					"https://takeuforward.org/data-structure/kadanes-algorithm-maximum-subarray-sum-in-an-array/",
				order: 4,
			},
			{
				title: "Merge Intervals",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=2JzRBPFYbKE",
				leetcodeLink: "https://leetcode.com/problems/merge-intervals/",
				articleLink:
					"https://takeuforward.org/data-structure/merge-overlapping-sub-intervals/",
				order: 5,
			},
			{
				title: "Sort Colors (Dutch National Flag)",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=tp8JIuCXBaU",
				leetcodeLink: "https://leetcode.com/problems/sort-colors/",
				articleLink:
					"https://takeuforward.org/data-structure/sort-an-array-of-0s-1s-and-2s/",
				order: 6,
			},
		],
	},
	{
		name: "Strings",
		description: "Problems related to string manipulation",
		order: 2,
		problems: [
			{
				title: "Valid Anagram",
				difficulty: "Easy",
				youtubeLink: "https://www.youtube.com/watch?v=9UtInBqnCgA",
				leetcodeLink: "https://leetcode.com/problems/valid-anagram/",
				articleLink: "https://takeuforward.org/strings/valid-anagram/",
				order: 1,
			},
			{
				title: "Valid Palindrome",
				difficulty: "Easy",
				youtubeLink: "https://www.youtube.com/watch?v=jJXJ16kPFWg",
				leetcodeLink: "https://leetcode.com/problems/valid-palindrome/",
				articleLink:
					"https://takeuforward.org/strings/valid-palindrome/",
				order: 2,
			},
			{
				title: "Longest Substring Without Repeating Characters",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=wiGpQwVHdE0",
				leetcodeLink:
					"https://leetcode.com/problems/longest-substring-without-repeating-characters/",
				articleLink:
					"https://takeuforward.org/data-structure/length-of-longest-substring-without-any-repeating-character/",
				order: 3,
			},
			{
				title: "Longest Palindromic Substring",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=XYQecbcd6_c",
				leetcodeLink:
					"https://leetcode.com/problems/longest-palindromic-substring/",
				articleLink:
					"https://takeuforward.org/strings/longest-palindromic-substring/",
				order: 4,
			},
			{
				title: "Minimum Window Substring",
				difficulty: "Hard",
				youtubeLink: "https://www.youtube.com/watch?v=jSto0O4AJbM",
				leetcodeLink:
					"https://leetcode.com/problems/minimum-window-substring/",
				articleLink:
					"https://takeuforward.org/strings/minimum-window-substring/",
				order: 5,
			},
		],
	},
	{
		name: "Linked List",
		description: "Problems related to singly and doubly linked lists",
		order: 3,
		problems: [
			{
				title: "Reverse Linked List",
				difficulty: "Easy",
				youtubeLink: "https://www.youtube.com/watch?v=iRtLEoL-r-g",
				leetcodeLink:
					"https://leetcode.com/problems/reverse-linked-list/",
				articleLink:
					"https://takeuforward.org/data-structure/reverse-a-linked-list/",
				order: 1,
			},
			{
				title: "Merge Two Sorted Lists",
				difficulty: "Easy",
				youtubeLink: "https://www.youtube.com/watch?v=Xb4slcp1U38",
				leetcodeLink:
					"https://leetcode.com/problems/merge-two-sorted-lists/",
				articleLink:
					"https://takeuforward.org/linked-list/merge-two-sorted-linked-lists/",
				order: 2,
			},
			{
				title: "Linked List Cycle",
				difficulty: "Easy",
				youtubeLink: "https://www.youtube.com/watch?v=wiOo4DC5GGA",
				leetcodeLink:
					"https://leetcode.com/problems/linked-list-cycle/",
				articleLink:
					"https://takeuforward.org/data-structure/detect-a-cycle-in-a-linked-list/",
				order: 3,
			},
			{
				title: "Remove Nth Node From End",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=3kMKYQ2wNIU",
				leetcodeLink:
					"https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
				articleLink:
					"https://takeuforward.org/data-structure/remove-n-th-node-from-the-end-of-a-linked-list/",
				order: 4,
			},
			{
				title: "Flatten a Multilevel Doubly Linked List",
				difficulty: "Hard",
				youtubeLink: "https://www.youtube.com/watch?v=eDMmKOzcRYA",
				leetcodeLink:
					"https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/",
				articleLink:
					"https://takeuforward.org/linked-list/flatten-a-linked-list/",
				order: 5,
			},
		],
	},
	{
		name: "Stacks & Queues",
		description: "Problems using stack and queue data structures",
		order: 4,
		problems: [
			{
				title: "Valid Parentheses",
				difficulty: "Easy",
				youtubeLink: "https://www.youtube.com/watch?v=wkDfsKijrZ8",
				leetcodeLink:
					"https://leetcode.com/problems/valid-parentheses/",
				articleLink:
					"https://takeuforward.org/data-structure/check-for-balanced-parentheses/",
				order: 1,
			},
			{
				title: "Min Stack",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=V09NfaGDyRQ",
				leetcodeLink: "https://leetcode.com/problems/min-stack/",
				articleLink:
					"https://takeuforward.org/data-structure/implement-min-stack/",
				order: 2,
			},
			{
				title: "Next Greater Element",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=Du881K7Ua3s",
				leetcodeLink:
					"https://leetcode.com/problems/next-greater-element-i/",
				articleLink:
					"https://takeuforward.org/data-structure/next-greater-element-using-stack/",
				order: 3,
			},
			{
				title: "Largest Rectangle in Histogram",
				difficulty: "Hard",
				youtubeLink: "https://www.youtube.com/watch?v=X0X6G-eWgQ8",
				leetcodeLink:
					"https://leetcode.com/problems/largest-rectangle-in-histogram/",
				articleLink:
					"https://takeuforward.org/data-structure/area-of-largest-rectangle-in-histogram/",
				order: 4,
			},
		],
	},
	{
		name: "Trees",
		description: "Binary tree and BST problems",
		order: 5,
		problems: [
			{
				title: "Inorder Traversal",
				difficulty: "Easy",
				youtubeLink: "https://www.youtube.com/watch?v=Z_NEgBgbRVI",
				leetcodeLink:
					"https://leetcode.com/problems/binary-tree-inorder-traversal/",
				articleLink:
					"https://takeuforward.org/data-structure/inorder-traversal-of-binary-tree/",
				order: 1,
			},
			{
				title: "Maximum Depth of Binary Tree",
				difficulty: "Easy",
				youtubeLink: "https://www.youtube.com/watch?v=hTM3phVI6YQ",
				leetcodeLink:
					"https://leetcode.com/problems/maximum-depth-of-binary-tree/",
				articleLink:
					"https://takeuforward.org/data-structure/maximum-depth-of-a-binary-tree/",
				order: 2,
			},
			{
				title: "Validate Binary Search Tree",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=s6ATEkipzow",
				leetcodeLink:
					"https://leetcode.com/problems/validate-binary-search-tree/",
				articleLink:
					"https://takeuforward.org/data-structure/check-if-a-tree-is-a-bst-or-bst/",
				order: 3,
			},
			{
				title: "Lowest Common Ancestor",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=_-QHfMDde90",
				leetcodeLink:
					"https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
				articleLink:
					"https://takeuforward.org/data-structure/lowest-common-ancestor-for-two-given-nodes/",
				order: 4,
			},
			{
				title: "Binary Tree Level Order Traversal",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=EoAsWbO7sqg",
				leetcodeLink:
					"https://leetcode.com/problems/binary-tree-level-order-traversal/",
				articleLink:
					"https://takeuforward.org/data-structure/level-order-traversal-of-a-binary-tree/",
				order: 5,
			},
		],
	},
	{
		name: "Recursion & Backtracking",
		description: "Recursive and backtracking based problems",
		order: 6,
		problems: [
			{
				title: "Subsets",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=REOH22Xwdkk",
				leetcodeLink: "https://leetcode.com/problems/subsets/",
				articleLink:
					"https://takeuforward.org/data-structure/power-set-print-all-the-possible-subsequences-of-the-string/",
				order: 1,
			},
			{
				title: "Permutations",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=YK78FU5Ffjw",
				leetcodeLink: "https://leetcode.com/problems/permutations/",
				articleLink:
					"https://takeuforward.org/data-structure/print-all-permutations-of-a-string-array/",
				order: 2,
			},
			{
				title: "Combination Sum",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=OyZFFqQtu98",
				leetcodeLink: "https://leetcode.com/problems/combination-sum/",
				articleLink:
					"https://takeuforward.org/data-structure/combination-sum-1/",
				order: 3,
			},
			{
				title: "N-Queens",
				difficulty: "Hard",
				youtubeLink: "https://www.youtube.com/watch?v=i05Ju7AftcM",
				leetcodeLink: "https://leetcode.com/problems/n-queens/",
				articleLink:
					"https://takeuforward.org/data-structure/n-queen-problem-return-all-distinct-solutions-to-the-n-queens-puzzle/",
				order: 4,
			},
		],
	},
	{
		name: "Dynamic Programming",
		description: "DP problems from basic to advanced",
		order: 7,
		problems: [
			{
				title: "Climbing Stairs",
				difficulty: "Easy",
				youtubeLink: "https://www.youtube.com/watch?v=mLfjzJsN8us",
				leetcodeLink: "https://leetcode.com/problems/climbing-stairs/",
				articleLink:
					"https://takeuforward.org/data-structure/dynamic-programming-climbing-stairs/",
				order: 1,
			},
			{
				title: "House Robber",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=GrMBfJNk_NY",
				leetcodeLink: "https://leetcode.com/problems/house-robber/",
				articleLink:
					"https://takeuforward.org/data-structure/dynamic-programming-house-robber/",
				order: 2,
			},
			{
				title: "Longest Common Subsequence",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=NPZn9jBrX8U",
				leetcodeLink:
					"https://leetcode.com/problems/longest-common-subsequence/",
				articleLink:
					"https://takeuforward.org/data-structure/longest-common-subsequence-dp-25/",
				order: 3,
			},
			{
				title: "0/1 Knapsack",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=GqOmJHQZivw",
				leetcodeLink:
					"https://leetcode.com/problems/partition-equal-subset-sum/",
				articleLink:
					"https://takeuforward.org/data-structure/0-1-knapsack-dp-19/",
				order: 4,
			},
			{
				title: "Edit Distance",
				difficulty: "Hard",
				youtubeLink: "https://www.youtube.com/watch?v=fJaKO8FbDdo",
				leetcodeLink: "https://leetcode.com/problems/edit-distance/",
				articleLink:
					"https://takeuforward.org/data-structure/edit-distance-dp-33/",
				order: 5,
			},
		],
	},
	{
		name: "Graphs",
		description: "Graph traversal and algorithm problems",
		order: 8,
		problems: [
			{
				title: "Number of Islands",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=muncqlKJrH0",
				leetcodeLink:
					"https://leetcode.com/problems/number-of-islands/",
				articleLink:
					"https://takeuforward.org/graph/number-of-islands/",
				order: 1,
			},
			{
				title: "Clone Graph",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=mQeF6bN8hMk",
				leetcodeLink: "https://leetcode.com/problems/clone-graph/",
				articleLink: "https://takeuforward.org/graph/clone-graph/",
				order: 2,
			},
			{
				title: "Course Schedule (Topological Sort)",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=WAOfKpxYHR8",
				leetcodeLink: "https://leetcode.com/problems/course-schedule/",
				articleLink:
					"https://takeuforward.org/data-structure/course-schedule-i-and-ii-pre-requisite-tasks/",
				order: 3,
			},
			{
				title: "Dijkstra's Algorithm",
				difficulty: "Medium",
				youtubeLink: "https://www.youtube.com/watch?v=V6H1qAeB-l4",
				leetcodeLink:
					"https://leetcode.com/problems/network-delay-time/",
				articleLink:
					"https://takeuforward.org/data-structure/dijkstras-algorithm-using-priority-queue/",
				order: 4,
			},
			{
				title: "Word Ladder",
				difficulty: "Hard",
				youtubeLink: "https://www.youtube.com/watch?v=tRPda0rcf8E",
				leetcodeLink: "https://leetcode.com/problems/word-ladder/",
				articleLink:
					"https://takeuforward.org/graph/word-ladder-i-g-29/",
				order: 5,
			},
		],
	},
];

const seedDB = async () => {
	try {
		await mongoose.connect(process.env.MONGODB_URI);
		console.log("Connected to MongoDB for seeding...");

		// Clear existing data
		await Topic.deleteMany({});
		await Problem.deleteMany({});
		console.log("Cleared existing topics and problems");

		for (const topicData of dsaData) {
			const { problems, ...topicFields } = topicData;

			// Create topic
			const topic = await Topic.create(topicFields);
			console.log(`Created topic: ${topic.name}`);

			// Create problems for this topic
			const problemDocs = problems.map((p) => ({
				...p,
				topic: topic._id,
			}));
			await Problem.insertMany(problemDocs);
			console.log(`  -> Added ${problems.length} problems`);
		}

		console.log("\nSeeding complete!");
		process.exit(0);
	} catch (error) {
		console.error("Seeding error:", error.message);
		process.exit(1);
	}
};

seedDB();
