<script setup>
import { HandHeart, ListChecks } from 'lucide-vue-next';
import { VIEW_MODES } from '../domain/constants';

defineProps({
  modelValue: {
    type: String,
    required: true,
  },
  requestCount: {
    type: Number,
    required: true,
  },
  helperCount: {
    type: Number,
    required: true,
  },
});

defineEmits(['update:modelValue']);
</script>

<template>
  <div class="mode-tabs" role="tablist" aria-label="信息类型">
    <button
      class="mode-tab"
      :class="{ active: modelValue === VIEW_MODES.requests }"
      type="button"
      @click="$emit('update:modelValue', VIEW_MODES.requests)"
    >
      <ListChecks :size="18" />
      求助任务
      <span>{{ requestCount }}</span>
    </button>
    <button
      class="mode-tab"
      :class="{ active: modelValue === VIEW_MODES.helpers }"
      type="button"
      @click="$emit('update:modelValue', VIEW_MODES.helpers)"
    >
      <HandHeart :size="18" />
      我能帮忙
      <span>{{ helperCount }}</span>
    </button>
  </div>
</template>
