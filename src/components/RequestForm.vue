<script setup>
import { reactive, ref } from 'vue';
import { Send } from 'lucide-vue-next';
import { HELP_EXCHANGE_OPTIONS, TASK_TYPES } from '../domain/constants';

const emit = defineEmits(['submit']);
const error = ref('');

const form = reactive({
  publisher: '',
  type: TASK_TYPES[0],
  description: '',
  area: '',
  expectedTime: '',
  exchange: HELP_EXCHANGE_OPTIONS[0],
  contact: '',
});

function submit() {
  error.value = '';
  const requiredFields = ['publisher', 'type', 'description', 'area', 'expectedTime', 'exchange', 'contact'];
  const missed = requiredFields.some((field) => !String(form[field]).trim());

  if (missed) {
    error.value = '请完整填写求助任务信息。';
    return;
  }

  emit('submit', { ...form });
  Object.assign(form, {
    publisher: '',
    type: TASK_TYPES[0],
    description: '',
    area: '',
    expectedTime: '',
    exchange: HELP_EXCHANGE_OPTIONS[0],
    contact: '',
  });
}
</script>

<template>
  <form class="panel form-panel" @submit.prevent="submit">
    <div class="panel-heading">
      <h2>发布求助</h2>
      <p>把需要邻居搭把手的事说清楚。</p>
    </div>

    <label class="field">
      <span>发布人</span>
      <input v-model="form.publisher" placeholder="如：王阿姨 / 7栋小李" />
    </label>

    <label class="field">
      <span>任务类型</span>
      <select v-model="form.type">
        <option v-for="type in TASK_TYPES" :key="type" :value="type">{{ type }}</option>
      </select>
    </label>

    <label class="field">
      <span>任务描述</span>
      <textarea v-model="form.description" rows="4" placeholder="说明任务内容、注意事项和地点细节" />
    </label>

    <div class="form-grid">
      <label class="field">
        <span>所在区域</span>
        <input v-model="form.area" placeholder="如：阳光花园 3 栋" />
      </label>
      <label class="field">
        <span>期望完成时间</span>
        <input v-model="form.expectedTime" placeholder="如：今晚 8 点前" />
      </label>
    </div>

    <div class="form-grid">
      <label class="field">
        <span>互助方式</span>
        <select v-model="form.exchange">
          <option v-for="option in HELP_EXCHANGE_OPTIONS" :key="option" :value="option">{{ option }}</option>
        </select>
      </label>
      <label class="field">
        <span>联系方式</span>
        <input v-model="form.contact" placeholder="电话 / 微信 / 门牌留言" />
      </label>
    </div>

    <p v-if="error" class="form-error">{{ error }}</p>
    <button class="primary-button" type="submit">
      <Send :size="18" />
      发布求助
    </button>
  </form>
</template>
