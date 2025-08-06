<script lang="ts" setup>
import { useTodosStore } from '@/stores/todos'

const todosStore = useTodosStore()
</script>

<template>
  <div class="multiple-actions-container">
    <div class="actions-header">
      <h3 class="actions-title">Quick Actions</h3>
    </div>
    <div class="actions-grid">
      <button @click="todosStore.markAllAsCompleted" class="action-btn btn-complete">
        <span class="btn-icon">✓</span>
        Mark All Complete
      </button>
      <button @click="todosStore.markAllAsIncomplete" class="action-btn btn-incomplete">
        <span class="btn-icon">↺</span>
        Mark All Incomplete
      </button>
      <button @click="todosStore.removeCompleted" class="action-btn btn-remove">
        <span class="btn-icon">🗑</span>
        Remove Completed
      </button>
    </div>
  </div>
</template>

<style scoped>
.multiple-actions-container {
  background: linear-gradient(135deg, #f0f9f0 0%, #e8f5e8 100%);
  border: 2px solid #42b883;
  border-radius: 8px;
  padding: 12px;
  margin-top: 12px;
  box-shadow: 0 2px 8px rgba(66, 184, 131, 0.1);
  transition: all 0.3s ease;
}

.multiple-actions-container:hover {
  box-shadow: 0 4px 16px rgba(66, 184, 131, 0.15);
  border-color: #369870;
}

.actions-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(66, 184, 131, 0.2);
}

.actions-title {
  font-size: 18px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0;
}

.toggle-all {
  display: flex;
  align-items: center;
  gap: 8px;
}

.toggle-checkbox {
  width: 18px;
  height: 18px;
  accent-color: #42b883;
  cursor: pointer;
  border-radius: 4px;
}

.toggle-label {
  font-size: 14px;
  font-weight: 500;
  color: #2c3e50;
  cursor: pointer;
  user-select: none;
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 8px;
}

.action-btn {
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: white;
}

.action-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.action-btn:active {
  transform: translateY(0);
}

.btn-complete {
  background: linear-gradient(135deg, #42b883 0%, #369870 100%);
}

.btn-complete:hover {
  background: linear-gradient(135deg, #369870 0%, #2d7a5f 100%);
}

.btn-incomplete {
  background: linear-gradient(135deg, #ffc107 0%, #e0a800 100%);
}

.btn-incomplete:hover {
  background: linear-gradient(135deg, #e0a800 0%, #c69500 100%);
}

.btn-remove {
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
}

.btn-remove:hover {
  background: linear-gradient(135deg, #c82333 0%, #a71e2a 100%);
}

.btn-icon {
  font-size: 16px;
  line-height: 1;
}

@media (max-width: 768px) {
  .actions-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .toggle-all {
    align-self: flex-end;
  }

  .actions-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
</style>
