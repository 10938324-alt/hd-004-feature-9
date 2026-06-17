<script setup>
import { RotateCcw, Search } from 'lucide-vue-next';
import { TASK_TYPES } from '../domain/constants';

defineProps({
  filters: {
    type: Object,
    required: true,
  },
});

defineEmits(['reset']);
</script>

<template>
  <section class="toolbar" aria-label="筛选">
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

    <button class="icon-button" type="button" title="重置筛选" @click="$emit('reset')">
      <RotateCcw :size="18" />
    </button>
  </section>
</template>
