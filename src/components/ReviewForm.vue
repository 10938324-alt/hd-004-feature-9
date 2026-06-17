<script setup>
import { reactive, ref, watch } from 'vue';
import { Star } from 'lucide-vue-next';

const props = defineProps({
  targetName: {
    type: String,
    required: true,
  },
  relatedItemId: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(['submit']);
const error = ref('');
const form = reactive({
  fromName: '',
  rating: 5,
  content: '',
});

watch(
  () => props.relatedItemId,
  () => {
    error.value = '';
  },
);

function submit() {
  error.value = '';

  if (!form.fromName.trim() || !form.content.trim()) {
    error.value = '请填写评价人和评价内容。';
    return;
  }

  emit('submit', {
    ...form,
    targetName: props.targetName,
    relatedItemId: props.relatedItemId,
  });

  Object.assign(form, {
    fromName: '',
    rating: 5,
    content: '',
  });
}
</script>

<template>
  <form class="review-form" @submit.prevent="submit">
    <div class="rating-picker" aria-label="评分">
      <button
        v-for="value in 5"
        :key="value"
        type="button"
        :class="{ active: value <= form.rating }"
        :title="`${value} 星`"
        @click="form.rating = value"
      >
        <Star :size="18" />
      </button>
    </div>

    <label class="field">
      <span>评价人</span>
      <input v-model="form.fromName" placeholder="你的称呼" />
    </label>
    <label class="field">
      <span>文字评价</span>
      <textarea v-model="form.content" rows="3" placeholder="描述这次互助体验" />
    </label>

    <p v-if="error" class="form-error">{{ error }}</p>
    <button class="primary-button compact-button" type="submit">提交评价</button>
  </form>
</template>
