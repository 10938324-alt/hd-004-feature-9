<script setup>
import { ArrowUpDown, RotateCcw, Search } from 'lucide-vue-next';
import { SORT_LABELS, SORT_OPTIONS, TASK_TYPES } from '../domain/constants';

const props = defineProps({
  filters: {
    type: Object,
    required: true,
  },
  sort: {
    type: String,
    required: true,
  },
  isLoggedIn: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['reset', 'sort-change']);

function handleSortChange(event) {
  emit('sort-change', event.target.value);
}

const sortOptions = [
  { value: SORT_OPTIONS.latest, label: SORT_LABELS.latest },
  { value: SORT_OPTIONS.distance, label: SORT_LABELS.distance, disabled: !props.isLoggedIn },
];
</script>

<template>
  <section class="toolbar" aria-label="筛选和排序">
    <label class="field compact">
      <span>类型</span>
      <select v-model="filters.type">
        <option value="">全部类型</option>
        <option v-for="type in TASK_TYPES" :key="type" :value="type">{{ type }}</option>
      </select>
    </label>

    <label class="field compact grow">
      <span>区域</span>
      <div class="input-icon">
        <Search :size="17" />
        <input v-model="filters.area" type="search" placeholder="输入小区、街道或片区" />
      </div>
    </label>

    <label class="field compact sort-field">
      <span class="sort-label">
        <ArrowUpDown :size="14" />
        排序
      </span>
      <select :value="sort" @change="handleSortChange">
        <option
          v-for="option in sortOptions"
          :key="option.value"
          :value="option.value"
          :disabled="option.disabled"
        >
          {{ option.label }}
          <template v-if="option.disabled">（需登录）</template>
        </option>
      </select>
    </label>

    <button class="icon-button" type="button" title="重置筛选" @click="$emit('reset')">
      <RotateCcw :size="18" />
    </button>
  </section>
</template>
