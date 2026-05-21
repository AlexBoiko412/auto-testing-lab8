import axios from 'axios';
import { API_URL } from './config.js';

const client = axios.create({ baseURL: API_URL });

export const getPosts = () => client.get('/posts');
export const getPost = (id) => client.get(`/posts/${id}`);
export const createPost = (data) => client.post('/posts', data);
export const updatePost = (id, data) => client.put(`/posts/${id}`, data);
export const deletePost = (id) => client.delete(`/posts/${id}`);