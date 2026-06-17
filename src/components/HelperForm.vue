<script setup>
import { reactive, ref } from 'vue';
import { HandHeart } from 'lucide-vue-next';
import { SERVICE_PERIODS, TASK_TYPES } from '../domain/constants';

const emit = defineEmits(['submit']);
const error = ref('');

const form = reactive({
  publisher: '',
  type: TASK_TYPES[0],
  area: '',
  availableTime: SERVICE_PERIODS[5],
  contact: '',
  note: '',
});

function submit() {
  error.value = '';
  const requiredFields = ['publisher', 'type', 'area', 'availableTime', 'contact'];
  const missed = requiredFields.some((field) => !String(form[field]).trim());

  if (missed) {
    error.value = '请完整填写可提供帮助信息。';
    return;
  }

  emit('submit', { ...form });
  Object.assign(form, {
    publisher: '',
    type: TASK_TYPES[0],
    area: '',
    availableTime: SERVICE_PERIODS[5],
    contact: '',
    note: '',
  });
}
</script>

<template>
  <form class="panel form-panel" @submit.prevent="submit">
    <div class="panel-heading">
      <h2>登记能力</h2>
      <p>让附近居民知道你能提供哪些帮助。</p>
    </div>

    <label class="field">
      <span>发布人</span>
      <input v-model="form.publisher" placeholder="如：2栋陈师傅" />
    </label>

    <div class="form-grid">
      <label class="field">
        <span>帮助类型</span>
        <select v-model="form.type">
          <option v-for="type in TASK_TYPES" :key="type" :value="type">{{ type }}</option>
        </select>
      </label>
      <label class="field">
        <span>可覆盖区域</span>
        <input v-model="form.area" placeholder="如：东门到地铁站沿线" />
      </label>
    </div>

    <div class="form-grid">
      <label class="field">
        <span>可服务时段</span>
        <select v-model="form.availableTime">
          <option v-for="period in SERVICE_PERIODS" :key="period" :value="period">{{ period }}</option>
        </select>
      </label>
      <label class="field">
        <span>联系方式</span>
        <input v-model="form.contact" placeholder="电话 / 微信 / 门牌留言" />
      </label>
    </div>

    <label class="field">
      <span>补充说明</span>
      <textarea v-model="form.note" rows="3" placeholder="可说明工具、车辆、经验或限制条件" />
    </label>

    <p v-if="error" class="form-error">{{ error }}</p>
    <button class="secondary-button" type="submit">
      <HandHeart :size="18" />
      发布能力
    </button>
  </form>
</template>
