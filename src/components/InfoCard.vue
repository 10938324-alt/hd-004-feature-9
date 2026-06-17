<script setup>
import { Clock, MapPin, Star, UserRound } from 'lucide-vue-next';
import { TASK_STATUS } from '../domain/constants';

defineProps({
  item: {
    type: Object,
    required: true,
  },
  kind: {
    type: String,
    required: true,
  },
  profile: {
    type: Object,
    required: true,
  },
});

defineEmits(['select']);
</script>

<template>
  <article class="info-card" tabindex="0" @click="$emit('select', item)" @keydown.enter="$emit('select', item)">
    <header>
      <span class="type-chip">{{ item.type }}</span>
      <span v-if="kind === 'request'" class="status-chip" :class="item.status">
        {{ TASK_STATUS[item.status] }}
      </span>
    </header>

    <h3>{{ kind === 'request' ? item.description : item.note || '可提供邻里帮助' }}</h3>

    <div class="meta-list">
      <span>
        <MapPin :size="15" />
        {{ item.area }}
      </span>
      <span>
        <Clock :size="15" />
        {{ kind === 'request' ? item.expectedTime : item.availableTime }}
      </span>
      <span>
        <UserRound :size="15" />
        {{ item.publisher }}
      </span>
    </div>

    <footer>
      <span v-if="kind === 'request'" class="exchange">{{ item.exchange }}</span>
      <span v-else class="exchange">可联系协助</span>
      <span class="rating">
        <Star :size="15" />
        {{ profile.averageRating ? profile.averageRating.toFixed(1) : '暂无' }}
      </span>
    </footer>
  </article>
</template>
