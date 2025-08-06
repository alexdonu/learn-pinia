<script setup lang="ts">
import { useTodosStore } from '@/stores/todos'
import { storeToRefs } from 'pinia'

const todosStore = useTodosStore()
const { todo } = storeToRefs(todosStore)
</script>

<template>
  <div class="create-todo-container">
    <form @submit.prevent="todosStore.addTodo(todo)" class="create-todo-form">
      <div class="input-group">
        <input 
          type="text" 
          v-model="todo" 
          placeholder="Add a new todo..." 
          class="todo-input"
        />
        <button type="submit" class="add-btn">
          <span class="btn-icon">+</span>
          Add Todo
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.create-todo-container {
  margin-bottom: 12px;
}

.create-todo-form {
  background: linear-gradient(135deg, #f0f9f0 0%, #e8f5e8 100%);
  border: 2px solid #42b883;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 2px 8px rgba(66, 184, 131, 0.1);
  transition: all 0.3s ease;
}

.create-todo-form:hover {
  box-shadow: 0 4px 16px rgba(66, 184, 131, 0.15);
  border-color: #369870;
}

.input-group {
  display: flex;
  gap: 8px;
  align-items: center;
  width: 100%;
}

.todo-input {
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  padding: 8px 12px;
  border: 2px solid #42b883;
  border-radius: 6px;
  font-size: 16px;
  background: white;
  transition: all 0.2s ease;
  color: #2c3e50;
}

.todo-input:focus {
  outline: none;
  border-color: #369870;
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.1);
}

.todo-input::placeholder {
  color: #a0a0a0;
  font-style: italic;
}

.add-btn {
  flex: 0 0 auto;
  padding: 8px 16px;
  background: linear-gradient(135deg, #42b883 0%, #369870 100%);
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.add-btn:hover {
  background: linear-gradient(135deg, #369870 0%, #2d7a5f 100%);
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.add-btn:active {
  transform: translateY(0);
}

.btn-icon {
  font-size: 20px;
  font-weight: bold;
  line-height: 1;
}

@media (max-width: 768px) {
  .input-group {
    flex-direction: column;
    gap: 16px;
  }
  
  .add-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
