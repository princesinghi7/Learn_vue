<script setup>
import { ref } from 'vue'

const posts = ref([
  {
    id: 1,
    image: 'https://picsum.photos/400/300?1',
    caption: 'Beautiful day 🌄',
    likes: 12,
    liked: false,
    commentInput: '',
    comments: []
  },
  {
    id: 2,
    image: 'https://picsum.photos/400/300?2',
    caption: 'Vue is awesome 🚀',
    likes: 8,
    liked: false,
    commentInput: '',
    comments: []
  }
])

// ❤️ Like toggle
const toggleLike = (post) => {
  post.liked = !post.liked
  post.likes += post.liked ? 1 : -1
}

// ❤️ Double click like
const doubleLike = (post) => {
  if (!post.liked) {
    post.liked = true
    post.likes++
  }
}

// 💬 Add comment
const addComment = (post) => {
  if (post.commentInput.trim() === '') return

  post.comments.push(post.commentInput)
  post.commentInput = ''
}
</script>

<template>
  <div class="feed">

    <div v-for="post in posts" :key="post.id" class="card">

      <!-- IMAGE -->
      <div class="img-container" @dblclick="doubleLike(post)">
        <img :src="post.image" />
      </div>

      <!-- CONTENT -->
      <div class="content">
        <p class="caption">{{ post.caption }}</p>

        <!-- LIKE -->
        <div class="actions">
          <button 
            class="like-btn"
            :class="{ liked: post.liked }"
            @click="toggleLike(post)"
          >
            ❤️
          </button>
          <span>{{ post.likes }} likes</span>
        </div>

        <!-- COMMENTS LIST -->
        <div class="comments">
          <p v-for="(c, i) in post.comments" :key="i">💬 {{ c }}</p>
        </div>

        <!-- COMMENT INPUT -->
        <div class="comment-box">
          <input 
            v-model="post.commentInput"
            @keyup.enter="addComment(post)"
            placeholder="Add a comment..."
          />
          <button @click="addComment(post)">Post</button>
        </div>

      </div>

    </div>

  </div>
</template>

<style scoped>

/* Feed */
.feed {
  width: 380px;
}

/* Card */
.card {
  backdrop-filter: blur(15px);
  background: rgba(255,255,255,0.15);
  border-radius: 20px;
  margin-bottom: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-8px) scale(1.02);
}

/* Image */
.img-container {
  overflow: hidden;
  cursor: pointer;
}

img {
  width: 100%;
  height: 250px;
  object-fit: cover;
  transition: 0.4s;
}

.card:hover img {
  transform: scale(1.1);
}

/* Content */
.content {
  padding: 15px;
  color: white;
}

.caption {
  font-weight: bold;
}

/* Actions */
.actions {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 10px 0;
}

/* Like button */
.like-btn {
  font-size: 20px;
  background: none;
  border: none;
  cursor: pointer;
  transition: 0.2s;
}

.like-btn:hover {
  transform: scale(1.2);
}

.liked {
  color: red;
  transform: scale(1.3);
}

/* Comments */
.comments {
  max-height: 80px;
  overflow-y: auto;
  font-size: 13px;
}

.comments p {
  margin: 5px 0;
}

/* Comment input */
.comment-box {
  display: flex;
  margin-top: 10px;
}

input {
  flex: 1;
  padding: 8px;
  border-radius: 10px;
  border: none;
  outline: none;
}

button {
  margin-left: 5px;
  padding: 8px 12px;
  border: none;
  background: #667eea;
  color: white;
  border-radius: 10px;
  cursor: pointer;
}
</style>