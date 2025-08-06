<script setup lang="ts">
import CreateTodo from '@/components/CreateTodo.vue'
import MultipleActions from '@/components/MultipleActions.vue'
import TodosList from '@/components/TodosList.vue'
</script>

<template>
  <div class="default-page">
    <div class="container">
      <header class="app-header">
        <h1 class="app-title">Vue Todo App</h1>
        <p class="app-subtitle">Manage your tasks with ease</p>
      </header>
      
      <main class="app-main">
        <CreateTodo />
        <TodosList />
        <MultipleActions />
      </main>
    </div>
  </div>
</template>

<style scoped>
.default-page {
  width: 100%;
  max-width: none;
}

.container {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 0 2px;
}

.app-header {
  text-align: center;
  margin-bottom: 20px;
  padding: 16px 0;
  background: linear-gradient(135deg, #f0f9f0 0%, #e8f5e8 100%);
  border: 2px solid #42b883;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(66, 184, 131, 0.1);
}

.app-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #42b883 0%, #369870 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.app-subtitle {
  font-size: 1.2rem;
  color: #6c757d;
  font-weight: 400;
}

.app-main {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (max-width: 768px) {
  .container {
    padding: 0 2px;
  }
  
  .app-header {
    padding: 12px 16px;
    margin-bottom: 16px;
  }
  
  .app-title {
    font-size: 2rem;
  }
  
  .app-subtitle {
    font-size: 1rem;
  }
  
  .app-main {
    gap: 10px;
  }
}</style>
