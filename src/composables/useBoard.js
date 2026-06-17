import { computed, onMounted, reactive, watch } from 'vue';
import { DEFAULT_SORT, EMPTY_FILTERS, SORT_OPTIONS, VIEW_MODES } from '../domain/constants';
import {
  buildLeaderboard,
  buildUserProfiles,
  createHelper,
  createRequest,
  createReview,
  filterByTypeAndArea,
  sortItems,
  updateRequestStatus,
} from '../services/boardService';
import { loadBoardState, saveBoardState } from '../services/storage';

const USER_AREA_KEY = 'neighbor-help-board:user-area';

function getUserArea() {
  try {
    return localStorage.getItem(USER_AREA_KEY) || '';
  } catch {
    return '';
  }
}

function setUserArea(area) {
  try {
    localStorage.setItem(USER_AREA_KEY, area);
  } catch {
    // ignore
  }
}

function parseQueryParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    type: params.get('type') || '',
    area: params.get('area') || '',
    sort: params.get('sort') || DEFAULT_SORT,
    mode: params.get('mode') || VIEW_MODES.requests,
  };
}

function updateQueryParams(filters, sort, mode) {
  const params = new URLSearchParams();
  if (filters.type) params.set('type', filters.type);
  if (filters.area) params.set('area', filters.area);
  if (sort && sort !== DEFAULT_SORT) params.set('sort', sort);
  if (mode && mode !== VIEW_MODES.requests) params.set('mode', mode);

  const queryString = params.toString();
  const newUrl = queryString ? `${window.location.pathname}?${queryString}` : window.location.pathname;
  window.history.replaceState(null, '', newUrl);
}

export function useBoard() {
  const state = reactive(loadBoardState());
  const userArea = reactive({ value: getUserArea() });

  const queryParams = parseQueryParams();
  const ui = reactive({
    mode: Object.values(VIEW_MODES).includes(queryParams.mode) ? queryParams.mode : VIEW_MODES.requests,
    filters: {
      type: queryParams.type || EMPTY_FILTERS.type,
      area: queryParams.area || EMPTY_FILTERS.area,
    },
    sort: Object.values(SORT_OPTIONS).includes(queryParams.sort) ? queryParams.sort : DEFAULT_SORT,
    selectedItem: null,
  });

  watch(
    state,
    () => {
      saveBoardState(state);
    },
    { deep: true },
  );

  watch(userArea, (newVal) => {
    setUserArea(newVal.value);
  });

  const queryParamsComputed = computed(() => ({
    type: ui.filters.type,
    area: ui.filters.area,
    sort: ui.sort,
    mode: ui.mode,
  }));

  watch(
    queryParamsComputed,
    () => {
      updateQueryParams(ui.filters, ui.sort, ui.mode);
    },
    { deep: true },
  );

  const filteredRequests = computed(() => {
    const filtered = filterByTypeAndArea(state.requests, ui.filters);
    const sortBy = userArea.value ? ui.sort : SORT_OPTIONS.latest;
    return sortItems(filtered, sortBy, userArea.value);
  });

  const filteredHelpers = computed(() => {
    const filtered = filterByTypeAndArea(state.helpers, ui.filters);
    const sortBy = userArea.value ? ui.sort : SORT_OPTIONS.latest;
    return sortItems(filtered, sortBy, userArea.value);
  });

  const profiles = computed(() => buildUserProfiles(state));
  const leaderboard = computed(() => buildLeaderboard(profiles.value));

  const isLoggedIn = computed(() => !!userArea.value);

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
    ui.sort = DEFAULT_SORT;
  }

  function setSort(sortOption) {
    ui.sort = sortOption;
  }

  function setUserLocation(area) {
    userArea.value = area;
  }

  return {
    state,
    ui,
    userArea,
    isLoggedIn,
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
    setSort,
    setUserLocation,
  };
}
