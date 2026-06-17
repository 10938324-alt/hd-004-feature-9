<script setup>
import { Inbox } from 'lucide-vue-next';
import InfoCard from './InfoCard.vue';

defineProps({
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
});

defineEmits(['select']);
</script>

<template>
  <section class="list-section">
    <div v-if="!items.length" class="empty-state">
      <Inbox :size="36" />
      <p>暂时没有符合条件的信息</p>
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
