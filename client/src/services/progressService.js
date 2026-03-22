import API from './api';

export const getProgress = () => API.get('/progress');
export const updateProgress = (problemId, completed) => API.post('/progress/update', { problemId, completed });
