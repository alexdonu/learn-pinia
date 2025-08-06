<script lang="ts" setup>
import { RouterLink } from 'vue-router'
import { defineProps, computed, ref } from 'vue'
import type { Todo } from '@/types/todo'
import { useTodosStore } from '@/stores/todos'
import { mdiPencil, mdiClose, mdiCheck } from '@mdi/js'

const props = defineProps<{
  todo: Todo
}>()

const todoToEdit = ref('')

const todosStore = useTodosStore()

const isCompleted = computed(() => props.todo?.completedAt != null)
const hasDescription = computed(() => props.todo.description != null)

const isEditMode = ref(false)

function handleTodoEdit() {
  todosStore.editTodo(props.todo.id, todoToEdit.value, undefined)

  isEditMode.value = false
  todoToEdit.value = ''
}

function toggleEditMode() {
  isEditMode.value = !isEditMode.value

  if (isEditMode.value) {
    todoToEdit.value = props.todo.title
  }
}
</script>

<template>
  <div class="todo-item-wrapper" :class="{ 'completed': isCompleted }">
    <div class="todo-item">
      <div class="todo-main">
        <div class="checkbox-container">
          <input
            type="checkbox"
            :checked="isCompleted"
            @change="todosStore.toggleTodoCompletion(props.todo)"
            class="todo-checkbox"
          />
        </div>

        <div class="todo-content">
          <div v-if="isEditMode" class="edit-container">
            <input 
              v-model="todoToEdit" 
              placeholder="Edit todo..."
              class="edit-input"
            />
          </div>
          <div v-else class="todo-text">
            <RouterLink 
              :to="`/todo-details/${props.todo.id}`"
              class="todo-link"
              :class="{ 'completed-text': isCompleted }"
            >
              <span class="todo-title">{{ props.todo.title }}</span>
            </RouterLink>
          </div>
        </div>
      </div>

      <div class="todo-actions">
        <button 
          v-if="isEditMode" 
          @click="handleTodoEdit"
          class="btn btn-save"
          title="Save"
        >
          <svg class="icon" viewBox="0 0 24 24">
            <path :d="mdiCheck" />
          </svg>
        </button>
        <button 
          v-else 
          @click="toggleEditMode"
          class="btn btn-edit"
          title="Edit"
        >
          <svg class="icon" viewBox="0 0 24 24">
            <path :d="mdiPencil" />
          </svg>
        </button>

        <button 
          @click="todosStore.removeTodo(props.todo)"
          class="btn btn-remove"
          title="Delete"
        >
          <svg class="icon" viewBox="0 0 24 24">
            <path :d="mdiClose" />
          </svg>
        </button>
      </div>
    </div>
    
    <!-- Description below the main container -->
    <div v-if="hasDescription && !isEditMode" class="todo-description-row">
      <span class="todo-description" :class="{ 'completed-text': isCompleted }">{{ props.todo.description }}</span>
    </div>
  </div>
</template>

<style scoped>
.todo-item-wrapper {
  margin-bottom: 6px;
  background: linear-gradient(135deg, #f0f9f0 0%, #e8f5e8 100%);
  border: 2px solid #42b883;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(66, 184, 131, 0.1);
  transition: all 0.3s ease;
}

.todo-item-wrapper:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(66, 184, 131, 0.2);
  border-color: #369870;
}

.todo-item-wrapper.completed {
  background: linear-gradient(135deg, #f8f8f8 0%, #e9e9e9 100%);
  border-color: #a0a0a0;
  opacity: 0.8;
}

.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
}

.todo-main {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}


.checkbox-container {
  margin-right: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.todo-checkbox {
  width: 20px;
  height: 20px;
  accent-color: #42b883;
  cursor: pointer;
  border-radius: 4px;
  margin: 0;
  vertical-align: middle;
  flex-shrink: 0;
}

.todo-content {
  flex: 1;
  min-width: 0;
}

.edit-container {
  width: 100%;
}

.edit-input {
  width: 100%;
  padding: 8px 12px;
  border: 2px solid #42b883;
  border-radius: 6px;
  font-size: 16px;
  background: white;
  transition: border-color 0.2s ease;
}

.edit-input:focus {
  outline: none;
  border-color: #369870;
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.1);
}

.todo-link {
  display: block;
  text-decoration: none;
  color: #2c3e50;
  transition: color 0.2s ease;
}

.todo-link:hover {
  color: #42b883;
}

.todo-title {
  font-weight: 600;
  font-size: 16px;
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.todo-description-row {
  padding: 6px 12px 8px 12px;
  border-top: 1px solid rgba(66, 184, 131, 0.1);
}

.todo-description {
  font-size: 14px;
  color: #6c757d;
  font-style: italic;
  display: block;
  line-height: 1.4;
}

.completed-text .todo-title {
  text-decoration: line-through;
  color: #9e9e9e;
}

.todo-description.completed-text {
  text-decoration: line-through;
  color: #bdbdbd;
}

.todo-actions {
  display: flex;
  gap: 4px;
  margin-left: 8px;
  align-items: flex-start;
  flex-shrink: 0;
}

.btn {
  padding: 6px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
}

.icon {
  width: 18px;
  height: 18px;
  fill: currentColor;
}

.btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.btn:active {
  transform: translateY(0);
}

.btn-save {
  background: linear-gradient(135deg, #42b883 0%, #369870 100%);
  color: white;
}

.btn-save:hover {
  background: linear-gradient(135deg, #369870 0%, #2d7a5f 100%);
}

.btn-edit {
  background: linear-gradient(135deg, #17a2b8 0%, #138496 100%);
  color: white;
}

.btn-edit:hover {
  background: linear-gradient(135deg, #138496 0%, #0f6674 100%);
}

.btn-remove {
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
  color: white;
}

.btn-remove:hover {
  background: linear-gradient(135deg, #c82333 0%, #a71e2a 100%);
}

/* Remove mobile responsive stacking - keep inline layout on all resolutions */
@media (max-width: 768px) {
  .todo-title {
    max-width: 200px; /* Ensure title doesn't take too much space on small screens */
  }
}
</style>
