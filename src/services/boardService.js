import { SORT_OPTIONS, TASK_STATUS } from '../domain/constants';

export function createRequest(form) {
  const now = new Date().toISOString();

  return {
    id: createId('req'),
    type: form.type.trim(),
    description: form.description.trim(),
    area: form.area.trim(),
    expectedTime: form.expectedTime.trim(),
    exchange: form.exchange.trim(),
    contact: form.contact.trim(),
    publisher: form.publisher.trim(),
    status: 'open',
    createdAt: now,
    updatedAt: now,
  };
}

export function createHelper(form) {
  const now = new Date().toISOString();

  return {
    id: createId('helper'),
    type: form.type.trim(),
    area: form.area.trim(),
    availableTime: form.availableTime.trim(),
    contact: form.contact.trim(),
    publisher: form.publisher.trim(),
    note: form.note.trim(),
    createdAt: now,
  };
}

export function createReview(form) {
  return {
    id: createId('review'),
    targetName: form.targetName.trim(),
    fromName: form.fromName.trim(),
    rating: Number(form.rating),
    content: form.content.trim(),
    relatedItemId: form.relatedItemId,
    createdAt: new Date().toISOString(),
  };
}

export function updateRequestStatus(request, status) {
  return {
    ...request,
    status,
    updatedAt: new Date().toISOString(),
  };
}

export function filterByTypeAndArea(items, filters) {
  const normalizedArea = filters.area.trim().toLowerCase();

  return items.filter((item) => {
    const typeMatched = !filters.type || item.type === filters.type;
    const areaMatched = !normalizedArea || item.area.toLowerCase().includes(normalizedArea);
    return typeMatched && areaMatched;
  });
}

export function buildUserProfiles(state) {
  const profiles = new Map();

  state.requests.forEach((request) => {
    ensureProfile(profiles, request.publisher);
    if (request.status === 'completed') {
      profiles.get(request.publisher).completedCount += 1;
    }
  });

  state.helpers.forEach((helper) => {
    ensureProfile(profiles, helper.publisher);
  });

  state.reviews.forEach((review) => {
    const profile = ensureProfile(profiles, review.targetName);
    profile.reviewCount += 1;
    profile.ratingTotal += review.rating;
  });

  return Array.from(profiles.values())
    .filter((profile) => profile.name)
    .map((profile) => {
      const averageRating = profile.reviewCount ? profile.ratingTotal / profile.reviewCount : 0;
      const completedCount = Math.max(profile.completedCount, profile.reviewCount);
      const goodReviewRate = profile.reviewCount
        ? countGoodReviews(state.reviews, profile.name) / profile.reviewCount
        : 0;

      return {
        ...profile,
        completedCount,
        averageRating,
        goodReviewRate,
        reputation: Math.round(completedCount * 12 + averageRating * 18 + goodReviewRate * 20),
      };
    });
}

export function buildLeaderboard(profiles) {
  return [...profiles]
    .sort((left, right) => {
      const leftScore = left.completedCount * 100 + left.goodReviewRate * 50 + left.averageRating * 10;
      const rightScore = right.completedCount * 100 + right.goodReviewRate * 50 + right.averageRating * 10;
      return rightScore - leftScore;
    })
    .slice(0, 8);
}

export function statusOptions() {
  return Object.entries(TASK_STATUS).map(([value, label]) => ({ value, label }));
}

function createId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function ensureProfile(profiles, rawName) {
  const name = rawName.trim();
  if (!profiles.has(name)) {
    profiles.set(name, {
      name,
      completedCount: 0,
      reviewCount: 0,
      ratingTotal: 0,
    });
  }

  return profiles.get(name);
}

function countGoodReviews(reviews, targetName) {
  return reviews.filter((review) => review.targetName === targetName && review.rating >= 4).length;
}

const AREA_COORDINATES = {
  '阳光花园': { x: 100, y: 100 },
  '阳光': { x: 100, y: 100 },
  '翠苑小区': { x: 200, y: 150 },
  '翠苑': { x: 200, y: 150 },
  '和平家园': { x: 150, y: 250 },
  '和平': { x: 150, y: 250 },
  '金色家园': { x: 300, y: 200 },
  '金色': { x: 300, y: 200 },
  '幸福里': { x: 250, y: 300 },
  '幸福': { x: 250, y: 300 },
  '康乐小区': { x: 80, y: 200 },
  '康乐': { x: 80, y: 200 },
  '荣盛花园': { x: 180, y: 80 },
  '荣盛': { x: 180, y: 80 },
  '万达广场': { x: 350, y: 350 },
  '万达': { x: 350, y: 350 },
  '中心公园': { x: 200, y: 200 },
  '中心': { x: 200, y: 200 },
};

const DEFAULT_COORDINATE = { x: 200, y: 200 };

function extractAreaName(areaText) {
  if (!areaText) return '';
  const patterns = [
    /^([^\d\s栋号楼房单元室]+)/,
    /^(.+?)(\d|$)/,
  ];
  for (const pattern of patterns) {
    const match = areaText.trim().match(pattern);
    if (match && match[1]) {
      return match[1].trim();
    }
  }
  return areaText.trim();
}

export function getCoordinateForArea(areaText) {
  const areaName = extractAreaName(areaText);
  if (!areaName) return DEFAULT_COORDINATE;

  for (const [key, coord] of Object.entries(AREA_COORDINATES)) {
    if (areaName.includes(key) || key.includes(areaName)) {
      return coord;
    }
  }
  return DEFAULT_COORDINATE;
}

export function calculateDistance(areaA, areaB) {
  const coordA = getCoordinateForArea(areaA);
  const coordB = getCoordinateForArea(areaB);
  const dx = coordA.x - coordB.x;
  const dy = coordA.y - coordB.y;
  return Math.sqrt(dx * dx + dy * dy);
}

export function sortItems(items, sortOption, userArea) {
  if (!items || items.length === 0) {
    return [];
  }

  const sorted = [...items];

  if (sortOption === SORT_OPTIONS.distance && userArea) {
    sorted.sort((a, b) => {
      const distA = calculateDistance(userArea, a.area);
      const distB = calculateDistance(userArea, b.area);
      return distA - distB;
    });
  } else {
    sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  return sorted;
}
