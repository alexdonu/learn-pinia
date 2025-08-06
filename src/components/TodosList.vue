<script setup lang="ts">
import { useTodosStore } from '@/stores/todos'
import { storeToRefs } from 'pinia'

import TodoItem from './TodoItem.vue'
const todosStore = useTodosStore()
const { todos } = storeToRefs(todosStore)
</script>

<template>
  <div>
    <div v-if="todos.length === 0">
      <div>📝</div>
      <p>No todos yet. Add one above to get started!</p>
    </div>
    <div>
      <TodoItem v-for="todo in todos" :key="todo.id" :todo="todo" />
    </div>
  </div>
</template>
