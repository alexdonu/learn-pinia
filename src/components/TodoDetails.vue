<script setup lang="ts">
import { ref } from 'vue'
import router from '@/router'
import { useTodosStore } from '@/stores/todos'

const todosStore = useTodosStore()
const todoId = router.currentRoute.value.params.id as string
const todo = todosStore.getTodoById(todoId)

if (!todo) {
  router.push('/not-found')
}

const editDescription = ref(todo?.description || '')
</script>

<template>
  <div class="todo-details-page">
    <div class="container" v-if="todo">
      <header class="details-header">
        <h1 class="details-title">Todo Details</h1>
      </header>

      <main class="details-main">
        <!-- Completion Status -->
        <div class="completion-status">
          <input
            type="checkbox"
            :checked="todo.completedAt != null"
            @change="todosStore.toggleTodoCompletion(todo)"
            class="status-checkbox"
          />
          <span class="status-text">{{ todo.completedAt ? 'Completed' : 'Mark as Complete' }}</span>
        </div>

        <!-- Title -->
        <div class="detail-section">
          <h2 class="section-title">Title</h2>
          <p class="section-content">{{ todo.title }}</p>
        </div>

        <!-- Description -->
        <div v-if="todo.description" class="detail-section">
          <h2 class="section-title">Description</h2>
          <p class="section-content">{{ todo.description }}</p>
        </div>

        <!-- Timestamps -->
        <div class="timestamps-grid">
          <div class="timestamp-item">
            <h3 class="timestamp-title">Created At</h3>
            <p class="timestamp-value">{{ new Date(todo.createdAt).toLocaleString() }}</p>
          </div>

          <div class="timestamp-item">
            <h3 class="timestamp-title">Updated At</h3>
            <p class="timestamp-value">{{ new Date(todo.updatedAt).toLocaleString() }}</p>
          </div>

          <div v-if="todo.completedAt" class="timestamp-item completed">
            <h3 class="timestamp-title">Completed At</h3>
            <p class="timestamp-value">{{ new Date(todo.completedAt).toLocaleString() }}</p>
          </div>
        </div>

        <!-- Edit Description -->
        <div class="edit-section">
          <h2 class="section-title">Edit Description</h2>
          <div class="edit-form">
            <input 
              type="text" 
              v-model="editDescription" 
              placeholder="Add or edit description..."
              class="edit-input"
            />
            <button @click="todosStore.editTodo(todo.id, undefined, editDescription)" class="save-btn">
              Save
            </button>
          </div>
        </div>

        <!-- Back Button -->
        <div class="back-section">
          <RouterLink to="/" class="back-link">
            ← Back to Todos
          </RouterLink>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.todo-details-page {
  width: 100%;
  max-width: none;
}

.container {
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 0 2px;
}

.details-header {
  text-align: center;
  margin-bottom: 30px;
  padding: 24px;
  background: linear-gradient(135deg, #f0f9f0 0%, #e8f5e8 100%);
  border: 2px solid #42b883;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(66, 184, 131, 0.1);
}

.details-title {
  font-size: 2.2rem;
  font-weight: 700;
  color: #2c3e50;
  background: linear-gradient(135deg, #42b883 0%, #369870 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.details-main {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.completion-status {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: linear-gradient(135deg, #f0f9f0 0%, #e8f5e8 100%);
  border: 2px solid #42b883;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(66, 184, 131, 0.1);
}

.status-checkbox {
  width: 20px;
  height: 20px;
  accent-color: #42b883;
  cursor: pointer;
}

.status-text {
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
}

.detail-section {
  padding: 20px;
  background: linear-gradient(135deg, #f0f9f0 0%, #e8f5e8 100%);
  border: 2px solid #42b883;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(66, 184, 131, 0.1);
}

.section-title {
  font-size: 1.3rem;
  font-weight: 600;
  color: #369870;
  margin-bottom: 12px;
}

.section-content {
  font-size: 1.1rem;
  color: #2c3e50;
  line-height: 1.6;
}

.timestamps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
}

.timestamp-item {
  padding: 16px;
  background: linear-gradient(135deg, #f0f9f0 0%, #e8f5e8 100%);
  border: 2px solid #42b883;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(66, 184, 131, 0.1);
}

.timestamp-item.completed {
  border-color: #28a745;
  background: linear-gradient(135deg, #f0fff0 0%, #e8f8e8 100%);
}

.timestamp-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: #369870;
  margin-bottom: 6px;
}

.timestamp-value {
  font-size: 1rem;
  color: #2c3e50;
}

.edit-section {
  padding: 20px;
  background: linear-gradient(135deg, #f0f9f0 0%, #e8f5e8 100%);
  border: 2px solid #42b883;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(66, 184, 131, 0.1);
}

.edit-form {
  display: flex;
  gap: 12px;
  align-items: center;
}

.edit-input {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #42b883;
  border-radius: 8px;
  font-size: 16px;
  background: white;
  transition: border-color 0.2s ease;
}

.edit-input:focus {
  outline: none;
  border-color: #369870;
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.1);
}

.save-btn {
  padding: 12px 24px;
  background: linear-gradient(135deg, #42b883 0%, #369870 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.save-btn:hover {
  background: linear-gradient(135deg, #369870 0%, #2d7a5f 100%);
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.back-section {
  text-align: center;
  padding-top: 20px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  padding: 12px 24px;
  background: linear-gradient(135deg, #6c757d 0%, #5a6268 100%);
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.back-link:hover {
  background: linear-gradient(135deg, #5a6268 0%, #495057 100%);
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

@media (max-width: 768px) {
  .container {
    padding: 0 2px;
  }
  
  .details-header {
    padding: 20px 16px;
  }
  
  .details-title {
    font-size: 1.8rem;
  }
  
  .edit-form {
    flex-direction: column;
    align-items: stretch;
  }
  
  .timestamps-grid {
    grid-template-columns: 1fr;
  }
}</style>
