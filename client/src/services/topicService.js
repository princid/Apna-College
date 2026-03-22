import API from './api';

export const getTopics = () => API.get('/topics');
export const getProblemsByTopic = (topicId) => API.get(`/topics/${topicId}/problems`);
