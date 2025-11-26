import axiosClient from './axiosClient';

export default {
    getPosts(params = undefined) {
        const url = '/posts';
        return axiosClient.get(url, { params });
    },

    getPostById(postId) {
        const url = `/posts/${postId}`;
        return axiosClient.get(url);
    },

    createPost(data) {
        const url = '/posts';
        return axiosClient.post(url, data);
    },

    updatePost(postId, data) {
        const url = `/posts/${postId}`;
        return axiosClient.put(url, data);
    },

    deletePost(postId) {
        const url = `/posts/${postId}`;
        return axiosClient.delete(url);
    },

    getComments(postId) {
        const url = `/posts/${postId}/comments`;
        return axiosClient.get(url);
    }
};