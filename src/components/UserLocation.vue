<script setup>
import { ref, watch } from 'vue';
import { MapPin, Edit3, Check, X } from 'lucide-vue-next';

const props = defineProps({
  userArea: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['update']);

const isEditing = ref(false);
const editValue = ref('');

function startEdit() {
  editValue.value = props.userArea;
  isEditing.value = true;
}

function cancelEdit() {
  isEditing.value = false;
  editValue.value = '';
}

function saveLocation() {
  const value = editValue.value.trim();
  if (value) {
    emit('update', value);
  }
  isEditing.value = false;
  editValue.value = '';
}

watch(
  () => props.userArea,
  () => {
    if (isEditing.value && !props.userArea) {
      isEditing.value = false;
    }
  },
);
</script>

<template>
  <div class="panel location-panel">
    <div class="panel-heading">
      <h2>我的位置</h2>
      <p>设置小区位置，启用距离排序。</p>
    </div>

    <div v-if="userArea && !isEditing" class="location-display">
      <div class="location-info">
        <MapPin :size="18" class="location-icon" />
        <span class="location-text">{{ userArea }}</span>
      </div>
      <button class="text-button" type="button" @click="startEdit">
        <Edit3 :size="14" />
        修改
      </button>
    </div>

    <div v-else class="location-edit">
      <div class="field">
        <span>所在小区</span>
        <input
          v-model="editValue"
          type="text"
          placeholder="如：阳光花园 3 栋"
          @keyup.enter="saveLocation"
          @keyup.escape="cancelEdit"
        />
      </div>
      <div class="edit-actions">
        <button v-if="userArea" class="secondary-button" type="button" @click="cancelEdit">
          <X :size="16" />
          取消
        </button>
        <button class="primary-button" type="button" @click="saveLocation" :disabled="!editValue.trim()">
          <Check :size="16" />
          {{ userArea ? '保存' : '设置位置' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.location-panel {
  margin-bottom: 16px;
}

.location-display {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  background: var(--surface-soft);
  border-radius: 6px;
  border: 1px solid var(--line);
}

.location-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.location-icon {
  color: var(--primary);
}

.location-text {
  font-weight: 500;
  color: var(--text);
}

.text-button {
  display: flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  color: var(--primary);
  font-size: 0.875rem;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
}

.text-button:hover {
  background: rgba(22, 119, 97, 0.1);
}

.location-edit .field {
  margin-bottom: 12px;
}

.edit-actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

.secondary-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--surface);
  color: var(--text);
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s;
}

.secondary-button:hover {
  background: var(--surface-soft);
}

.primary-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  background: var(--primary);
  color: white;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background 0.2s;
}

.primary-button:hover:not(:disabled) {
  background: var(--primary-deep);
}

.primary-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field span {
  font-size: 0.85rem;
  color: var(--muted);
  font-weight: 500;
}

.field input {
  width: 100%;
  min-height: 38px;
  padding: 8px 12px;
  border: 1px solid #cfd8d0;
  border-radius: 6px;
  color: var(--text);
  background: var(--surface);
  font-size: 0.95rem;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.field input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(22, 119, 97, 0.15);
}
</style>
