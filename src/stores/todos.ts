import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import type { Todo } from '@/types/todo'

const LOCAL_STORAGE_KEY = 'vue-tasks-todo'

// Helper functions for localStorage
function loadTodosFromStorage(): Todo[] {
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.warn('Failed to load todos from localStorage:', error)
    return []
  }
}

function saveTodosToStorage(todos: Todo[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(todos))
  } catch (error) {
    console.warn('Failed to save todos to localStorage:', error)
  }
}

export const useTodosStore = defineStore('todos', () => {
  const todo = ref('')
  const todos = ref<Todo[]>(loadTodosFromStorage())

  // Watch todos array and save to localStorage whenever it changes
  watch(
    todos,
    (newTodos) => {
      saveTodosToStorage(newTodos)
    },
    { deep: true }
  )

  function addTodo(todoTitle: string) {
    todos.value.push({
      id: String(Date.now()),
      title: todoTitle,
      description: undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    })

    todo.value = ''
  }

  function removeTodo(todo: Todo) {
    todos.value = todos.value.filter((t) => t.id !== todo.id)
  }

  function toggleTodoCompletion(todo: Todo) {
    const index = todos.value.findIndex((t) => t.id === todo.id)

    if (index !== -1) {
      todos.value[index].completedAt = todos.value[index].completedAt
        ? undefined
        : new Date().toISOString()
      todos.value[index].updatedAt = new Date().toISOString()
    }
  }

  function editTodo(
    todoId: string,
    updatedTitle: string | undefined,
    updatedDescription: string | undefined,
  ) {
    const currentTodo = todos.value.find((t) => t.id === todoId)

    if (!currentTodo) {
      console.error(`Todo with id ${todoId} not found`)
      return
    }

    currentTodo.title = updatedTitle ? updatedTitle : currentTodo.title
    currentTodo.description = updatedDescription ? updatedDescription : currentTodo.description
    currentTodo.updatedAt = new Date().toISOString()
  }

  function getTodoById(todoId: string): Todo | undefined {
    return todos.value.find((t) => t.id === todoId)
  }

  function removeCompleted() {
    console.log(todos.value)
    todos.value = todos.value.filter((t) => {
      console.log(t.completedAt)

      return t.completedAt == null
    })
  }

  function markAllAsCompleted() {
    for (const element of todos.value) {
      if (!element.completedAt) {
        element.completedAt = new Date().toISOString()
        element.updatedAt = new Date().toISOString()
      }
    }
  }

  function markAllAsIncomplete() {
    for (const element of todos.value) {
      if (element.completedAt) {
        element.completedAt = undefined
        element.updatedAt = new Date().toISOString()
      }
    }
  }

  return {
    addTodo,
    removeTodo,
    toggleTodoCompletion,
    editTodo,
    getTodoById,
    removeCompleted,
    markAllAsCompleted,
    markAllAsIncomplete,
    todos,
    todo,
  }
})
