import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getProblemsByTopic, getTopics } from "../services/topicService";
import { getProgress, updateProgress } from "../services/progressService";
import "./Problems.css";

const Problems = () => {
	const { topicId } = useParams();
	const [problems, setProblems] = useState([]);
	const [progress, setProgress] = useState({});
	const [topicName, setTopicName] = useState("");
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const [problemsRes, progressRes, topicsRes] = await Promise.all(
					[getProblemsByTopic(topicId), getProgress(), getTopics()],
				);

				setProblems(problemsRes.data);
				setProgress(progressRes.data);

				// Find the topic name
				const topic = topicsRes.data.find((t) => t._id === topicId);
				if (topic) setTopicName(topic.name);
			} catch (error) {
				console.error("Error fetching problems:", error);
			} finally {
				setLoading(false);
			}
		};

		fetchData();
	}, [topicId]);

	const handleToggle = async (problemId) => {
		const newStatus = !progress[problemId];
		setProgress((prev) => ({ ...prev, [problemId]: newStatus }));

		try {
			await updateProgress(problemId, newStatus);
		} catch (error) {
			// Revert on failure
			setProgress((prev) => ({ ...prev, [problemId]: !newStatus }));
			console.error("Failed to update progress:", error);
		}
	};

	const completedCount = problems.filter((p) => progress[p._id]).length;

	if (loading) return <div className="loading">Loading...</div>;

	return (
		<div className="problems-page">
			<div className="problems-header">
				<Link to="/" className="back-link">
					← Back to Topics
				</Link>
				<h1>{topicName}</h1>
				<p className="problems-count">
					{completedCount} / {problems.length} completed
				</p>
			</div>

			<div className="problems-list">
				{problems.map((problem, index) => (
					<div
						key={problem._id}
						className={`problem-row ${progress[problem._id] ? "completed" : ""}`}
					>
						<div className="problem-left">
							<input
								type="checkbox"
								checked={!!progress[problem._id]}
								onChange={() => handleToggle(problem._id)}
								className="problem-checkbox"
							/>
							<span className="problem-index">{index + 1}.</span>
							<span className="problem-title">
								{problem.title}
							</span>
							<span
								className={`difficulty-badge ${problem.difficulty.toLowerCase()}`}
							>
								{problem.difficulty}
							</span>
						</div>

						<div className="problem-links">
							{problem.youtubeLink && (
								<a
									href={problem.youtubeLink}
									target="_blank"
									rel="noopener noreferrer"
									className="link-btn youtube"
								>
									▶ YouTube
								</a>
							)}
							{problem.leetcodeLink && (
								<a
									href={problem.leetcodeLink}
									target="_blank"
									rel="noopener noreferrer"
									className="link-btn leetcode"
								>
									💻 LeetCode
								</a>
							)}
							{problem.articleLink && (
								<a
									href={problem.articleLink}
									target="_blank"
									rel="noopener noreferrer"
									className="link-btn article"
								>
									📄 Article
								</a>
							)}
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default Problems;
