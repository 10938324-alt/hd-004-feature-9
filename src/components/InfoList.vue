<script setup>
import { computed } from 'vue';
import { Inbox, MapPin, Clock } from 'lucide-vue-next';
import InfoCard from './InfoCard.vue';
import { SORT_OPTIONS } from '../domain/constants';

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
  kind: {
    type: String,
    required: true,
  },
  getProfile: {
    type: Function,
    required: true,
  },
  sort: {
    type: String,
    default: SORT_OPTIONS.latest,
  },
});

defineEmits(['select']);

const emptyMessage = computed(() => {
  if (props.sort === SORT_OPTIONS.distance) {
    return '附近暂无求助，试试扩大筛选范围';
  }
  return '暂时没有符合条件的信息';
});

const emptyIcon = computed(() => {
  if (props.sort === SORT_OPTIONS.distance) {
    return MapPin;
  }
  return Inbox;
});
</script>

<template>
  <section class="list-section">
    <div v-if="!items.length" class="empty-state">
      <component :is="emptyIcon" :size="36" />
      <p>{{ emptyMessage }}</p>
    </div>

    <div v-else class="card-grid">
      <InfoCard
        v-for="item in items"
        :key="item.id"
        :item="item"
        :kind="kind"
        :profile="getProfile(item.publisher)"
        @select="$emit('select', $event)"
      />
    </div>
  </section>
</template>
