<script setup>
import { computed } from 'vue';
import { ClipboardList, UsersRound } from 'lucide-vue-next';
import DetailPanel from './components/DetailPanel.vue';
import FilterBar from './components/FilterBar.vue';
import HelperForm from './components/HelperForm.vue';
import InfoList from './components/InfoList.vue';
import Leaderboard from './components/Leaderboard.vue';
import ModeTabs from './components/ModeTabs.vue';
import RequestForm from './components/RequestForm.vue';
import UserLocation from './components/UserLocation.vue';
import { VIEW_MODES } from './domain/constants';
import { useBoard } from './composables/useBoard';

const board = useBoard();

const activeItems = computed(() =>
  board.ui.mode === VIEW_MODES.requests ? board.filteredRequests.value : board.filteredHelpers.value,
);
const activeKind = computed(() => (board.ui.mode === VIEW_MODES.requests ? 'request' : 'helper'));
const selectedProfile = computed(() =>
  board.ui.selectedItem ? board.getProfile(board.ui.selectedItem.publisher) : null,
);
const selectedReviews = computed(() =>
  board.ui.selectedItem ? board.getReviewsFor(board.ui.selectedItem.publisher) : [],
);

function selectItem(item) {
  board.ui.selectedItem = item;
}
</script>

<template>
  <main class="app-shell">
    <section class="hero-band">
      <div class="hero-copy">
        <div class="hero-icon">
          <UsersRound :size="24" />
        </div>
        <h1>邻里互助任务信息板</h1>
        <p>发布求助、登记能力、联系附近居民，并记录每一次靠谱的互助。</p>
      </div>
      <div class="hero-stats" aria-label="互助概览">
        <div>
          <strong>{{ board.state.requests.length }}</strong>
          <span>求助任务</span>
        </div>
        <div>
          <strong>{{ board.state.helpers.length }}</strong>
          <span>可帮忙信息</span>
        </div>
        <div>
          <strong>{{ board.state.reviews.length }}</strong>
          <span>互评记录</span>
        </div>
      </div>
    </section>

    <section class="workspace">
      <aside class="left-column">
        <UserLocation :user-area="board.userArea.value" @update="board.setUserLocation" />
        <RequestForm @submit="board.addRequest" />
        <HelperForm @submit="board.addHelper" />
      </aside>

      <section class="center-column">
        <div class="board-header">
          <div>
            <span class="eyebrow">
              <ClipboardList :size="16" />
              信息板
            </span>
            <h2>社区互助信息</h2>
          </div>
          <ModeTabs
            v-model="board.ui.mode"
            :request-count="board.filteredRequests.value.length"
            :helper-count="board.filteredHelpers.value.length"
          />
        </div>

        <FilterBar
          :filters="board.ui.filters"
          :sort="board.ui.sort"
          :is-logged-in="board.isLoggedIn.value"
          @reset="board.resetFilters"
          @sort-change="board.setSort"
        />
        <InfoList
          :items="activeItems"
          :kind="activeKind"
          :get-profile="board.getProfile"
          :sort="board.ui.sort"
          @select="selectItem"
        />
      </section>

      <aside class="right-column">
        <Leaderboard :profiles="board.leaderboard.value" />
      </aside>
    </section>

    <DetailPanel
      :item="board.ui.selectedItem"
      :profile="selectedProfile"
      :reviews="selectedReviews"
      @close="board.ui.selectedItem = null"
      @status-change="board.setRequestStatus"
      @review="board.addReview"
    />
  </main>
</template>
