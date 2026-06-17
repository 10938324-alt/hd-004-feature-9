import { computed, reactive, watch } from 'vue';
import { EMPTY_FILTERS, VIEW_MODES } from '../domain/constants';
import {
  buildLeaderboard,
  buildUserProfiles,
  createHelper,
  createRequest,
  createReview,
  filterByTypeAndArea,
  updateRequestStatus,
} from '../services/boardService';
import { loadBoardState, saveBoardState } from '../services/storage';

export function useBoard() {
  const state = reactive(loadBoardState());
  const ui = reactive({
    mode: VIEW_MODES.requests,
    filters: { ...EMPTY_FILTERS },
    selectedItem: null,
  });

  watch(
    state,
    () => {
      saveBoardState(state);
    },
    { deep: true },
  );

  const filteredRequests = computed(() => filterByTypeAndArea(state.requests, ui.filters));
  const filteredHelpers = computed(() => filterByTypeAndArea(state.helpers, ui.filters));
  const profiles = computed(() => buildUserProfiles(state));
  const leaderboard = computed(() => buildLeaderboard(profiles.value));

  function addRequest(form) {
    const request = createRequest(form);
    state.requests.unshift(request);
    ui.selectedItem = request;
  }

  function addHelper(form) {
    const helper = createHelper(form);
    state.helpers.unshift(helper);
    ui.selectedItem = helper;
  }

  function setRequestStatus(requestId, status) {
    const index = state.requests.findIndex((request) => request.id === requestId);
    if (index === -1) {
      return;
    }

    state.requests[index] = updateRequestStatus(state.requests[index], status);
    if (ui.selectedItem?.id === requestId) {
      ui.selectedItem = state.requests[index];
    }
  }

  function addReview(form) {
    state.reviews.unshift(createReview(form));
  }

  function getProfile(name) {
    return profiles.value.find((profile) => profile.name === name) ?? {
      name,
      completedCount: 0,
      averageRating: 0,
      reviewCount: 0,
      reputation: 0,
      goodReviewRate: 0,
    };
  }

  function getReviewsFor(name) {
    return state.reviews.filter((review) => review.targetName === name);
  }

  function resetFilters() {
    ui.filters = { ...EMPTY_FILTERS };
  }

  return {
    state,
    ui,
    filteredRequests,
    filteredHelpers,
    profiles,
    leaderboard,
    addRequest,
    addHelper,
    setRequestStatus,
    addReview,
    getProfile,
    getReviewsFor,
    resetFilters,
  };
}
