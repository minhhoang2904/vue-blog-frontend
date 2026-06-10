# API Client Usage Examples

All API endpoints are available through the `apiClient` object. Here's how to use them:

## Authentication

### Register

```javascript
import { apiClient } from '@/services/api.js';

const response = await apiClient.auth.register('user@example.com', 'johndoe', 'password123');
// response: { user, accessToken, refreshToken }
```

### Login

```javascript
const response = await apiClient.auth.login('user@example.com', 'password123');
// Automatically stores accessToken in localStorage
```

### Refresh Token

```javascript
const response = await apiClient.auth.refresh();
// response: { accessToken }
```

## Posts

### Get All Posts

```javascript
const response = await apiClient.posts.list((page = 1), (limit = 10));
// response: { posts: [], total: 100 }
```

### Get Single Post

```javascript
const post = await apiClient.posts.get('post-id');
```

### Create Post

```javascript
const newPost = await apiClient.posts.create(
  'My First Post',
  'This is the content...',
  'https://image-url.com/image.jpg' // optional
);
```

### Update Post

```javascript
const updated = await apiClient.posts.update(
  'post-id',
  'Updated Title',
  'Updated content...',
  'https://new-image.jpg'
);
```

### Delete Post

```javascript
await apiClient.posts.delete('post-id');
```

## Comments

### Get Post Comments

```javascript
const comments = await apiClient.comments.list('post-id');
```

### Create Comment

```javascript
const newComment = await apiClient.comments.create('post-id', 'This is my comment!');
```

### Delete Comment

```javascript
await apiClient.comments.delete('comment-id');
```

## Likes

### Like a Post

```javascript
await apiClient.likes.like('post-id');
```

### Unlike a Post

```javascript
await apiClient.likes.unlike('post-id');
```

## Users

### Get User Profile

```javascript
const profile = await apiClient.users.get('user-id');
// response: { id, username, profilePic, bio, posts: [...] }
```

### Get Current User

```javascript
const me = await apiClient.users.me();
```

### Update Profile

```javascript
await apiClient.users.update(
  'user-id',
  'newusername',
  'My bio...',
  'https://avatar-url.com/pic.jpg'
);
```

## In Vue Components

### With Composition API

```vue
<template>
  <div v-if="loading">Loading...</div>
  <div v-else-if="error" class="error">{{ error }}</div>
  <div v-else>
    <h1>{{ post.title }}</h1>
    <p>{{ post.content }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { apiClient } from '@/services/api.js';

const post = ref(null);
const loading = ref(true);
const error = ref(null);
const postId = route.params.id;

onMounted(async () => {
  try {
    post.value = await apiClient.posts.get(postId);
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
});
</script>
```

### With useAuth Composable

```vue
<script setup>
import { useAuth } from '@/composables/useAuth.js';

const { user, isAuthenticated, login, logout } = useAuth();

const handleLogin = async () => {
  try {
    await login(email, password);
    // user is now set, navigate to home
  } catch (err) {
    console.error('Login failed:', err);
  }
};
</script>
```

## Error Handling

All API calls are wrapped with error handling:

```javascript
try {
  const post = await apiClient.posts.create(title, content);
} catch (error) {
  if (error.status === 401) {
    // Unauthorized - need to login
  } else if (error.status === 403) {
    // Forbidden - don't have permission
  } else if (error.status === 404) {
    // Not found
  } else {
    // Other error
    console.error(error.message);
  }
}
```

## Token Management

The API client automatically handles JWT tokens:

- Stores `accessToken` in localStorage
- Includes token in all authenticated requests
- Refreshes token automatically when needed (401 response)

## Environment Configuration

Update `.env` if backend runs on different URL:

```env
VITE_API_URL=http://localhost:3000/api
```

Or for production:

```env
VITE_API_URL=https://api.yourdomain.com/api
```
