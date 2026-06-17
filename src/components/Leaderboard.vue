<script setup>
import { Award, Star } from 'lucide-vue-next';

defineProps({
  profiles: {
    type: Array,
    required: true,
  },
});
</script>

<template>
  <section class="panel leaderboard">
    <div class="panel-heading">
      <h2>互助达人榜</h2>
      <p>按完成次数与好评率综合排序。</p>
    </div>

    <div v-if="!profiles.length" class="mini-empty">完成互助并收到评价后会出现排行。</div>

    <ol v-else class="rank-list">
      <li v-for="(profile, index) in profiles" :key="profile.name">
        <span class="rank-badge">
          <Award v-if="index === 0" :size="16" />
          <template v-else>{{ index + 1 }}</template>
        </span>
        <div class="rank-main">
          <strong>{{ profile.name }}</strong>
          <span>{{ profile.completedCount }} 次互助 · {{ Math.round(profile.goodReviewRate * 100) }}% 好评</span>
        </div>
        <div class="rank-score">
          <Star :size="15" />
          {{ profile.averageRating ? profile.averageRating.toFixed(1) : '暂无' }}
        </div>
      </li>
    </ol>
  </section>
</template>
