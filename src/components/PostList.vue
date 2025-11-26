<template>
  <div class="container">
    <h2>Axios + Vue.js CRUD example</h2>
    <div v-if="loading">Loading...</div>
    <div v-if="error">{{ error }}</div>

    <div class="form">
      <input type="text" placeholder="Post Title" v-model="newTitle" />
      <input type="text" placeholder="Post Body" v-model="newBody" />
      <button @click="createPost">Add Post</button>
    </div>

    <h2>Posts List {{ posts.length }}</h2>
    <div v-for="post in posts" :key="post.id" class="post">
      <h3>{{ post.title }}</h3>
      <p>{{ post.body }}</p>
      <button @click="editPost(post)">Update</button>
      <button @click="deletePost(post.id)">Delete</button>
      <button @click="listComments(post.id)">View Comments</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import postApi from "../api/post.api.js";

const posts = ref([]);
const loading = ref(false);
const error = ref(null);
const newTitle = ref("");
const newBody = ref("");

onMounted(async () => {
  await fetchPosts();
});

const fetchPosts = async () => {
  loading.value = true;
  error.value = null;
  try {
    const response = await postApi.getPosts();
    posts.value = response.data;
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};

const deletePost = async (id) => {
  try {
    await postApi.deletePost(id);
    posts.value = posts.value.filter((post) => post.id !== id);
    alert("Post deleted successfully");
  } catch (err) {
    error.value = err.message;
  }
};

const createPost = async () => {
  try {
    const response = await postApi.createPost({
      title: newTitle.value,
      body: newBody.value,
    });
    posts.value.unshift(response.data);
    newTitle.value = "";
    newBody.value = "";
    alert("Post created successfully");
  } catch (err) {
    error.value = err.message;
  }
};

const editPost = (post) => {
  const updatedTitle = prompt("Edit Post Title", post.title);
  const updatedBody = prompt("Edit Post Body", post.body);
  if (updatedTitle !== null && updatedBody !== null) {
    updatePost({ ...post, title: updatedTitle, body: updatedBody });
  }
};

const updatePost = async (post) => {
  try {
    const response = await postApi.updatePost(post.id, {
      title: post.title,
      body: post.body,
    });
    const index = posts.value.findIndex((p) => p.id === post.id);
    posts.value[index] = response.data;
    alert("Post updated successfully");
  } catch (err) {
    error.value = err.message;
  }
};

const listComments = async (postId) => {
  try {
    const response = await postApi.getComments(postId);
    console.log("Comments for Post ID", postId, response.data);
    alert(`Fetched ${response.data.length} comments for Post ID ${postId}. Check console for details.`);
  } catch (err) {
    error.value = err.message;
  }
};
</script>

<style scoped>
.container {
  width: 500px;
  margin: auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.form input {
  display: block;
  margin-bottom: 10px;
  width: 100%;
}

.post {
  border: 1px solid #ddd;
  padding: 15px;
  margin-top: 10px;
  margin-bottom: 10px;
}

button {
  margin-right: 10px;
}
</style>
