import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { getTopics } from "../services/topicService";
import { getProgress } from "../services/progressService";
import { getProblemsByTopic } from "../services/topicService";
import "./Dashboard.css";

const Dashboard = () => {
	const { user } = useContext(AuthContext);
	const [topics, setTopics] = useState([]);
	const [progress, setProgress] = useState({});
	const [topicProblems, setTopicProblems] = useState({});
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const topicsRes = await getTopics();
				const topicsList = topicsRes.data;
				setTopics(topicsList);

				// Fetch progress
				const progressRes = await getProgress();
				setProgress(progressRes.data);

				// Fetch problem counts per topic
				const problemCounts = {};
				for (const topic of topicsList) {
					const problemsRes = await getProblemsByTopic(topic._id);
					problemCounts[topic._id] = problemsRes.data;
				}
				setTopicProblems(problemCounts);
			} catch (error) {
				console.error("Error fetching data:", error);
			} finally {
				setLoading(false);
			}
		};

		fetchData();
	}, []);

	// Calculate completed problems per topic
	const getTopicProgress = (topicId) => {
		const problems = topicProblems[topicId] || [];
		const completed = problems.filter((p) => progress[p._id]).length;
		return { completed, total: problems.length };
	};

	// Calculate total progress
	const getTotalProgress = () => {
		let totalCompleted = 0;
		let totalProblems = 0;
		topics.forEach((topic) => {
			const { completed, total } = getTopicProgress(topic._id);
			totalCompleted += completed;
			totalProblems += total;
		});
		return { completed: totalCompleted, total: totalProblems };
	};

	if (loading) return <div className="loading">Loading...</div>;

	const totalProgress = getTotalProgress();

	return (
		<div className="dashboard">
			<div className="dashboard-header">
				<h1>DSA Sheet</h1>
				<p>
					Welcome back, {user?.name}! Track your DSA preparation
					progress.
				</p>
				<div className="overall-progress">
					<div className="progress-bar-container">
						<div
							className="progress-bar-fill"
							style={{
								width:
									totalProgress.total > 0
										? `${(totalProgress.completed / totalProgress.total) * 100}%`
										: "0%",
							}}
						/>
					</div>
					<span className="progress-text">
						{totalProgress.completed} / {totalProgress.total}{" "}
						problems solved
					</span>
				</div>
			</div>

			<div className="topics-grid">
				{topics.map((topic) => {
					const { completed, total } = getTopicProgress(topic._id);
					const percentage =
						total > 0 ? Math.round((completed / total) * 100) : 0;

					return (
						<Link
							to={`/topic/${topic._id}`}
							key={topic._id}
							className="topic-card"
						>
							<h3>{topic.name}</h3>
							<p className="topic-desc">{topic.description}</p>
							<div className="topic-progress">
								<div className="progress-bar-container small">
									<div
										className="progress-bar-fill"
										style={{ width: `${percentage}%` }}
									/>
								</div>
								<span className="progress-text small">
									{completed}/{total} ({percentage}%)
								</span>
							</div>
						</Link>
					);
				})}
			</div>
		</div>
	);
};

export default Dashboard;
