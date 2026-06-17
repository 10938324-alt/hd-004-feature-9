const STORAGE_KEY = 'neighbor-help-board:v1';

export function createInitialState() {
  const baseTime = Date.now();
  const dayMs = 86400000;

  return {
    requests: [
      {
        id: 'req_001',
        type: '代取快递',
        description: '帮忙取一下快递，在小区门口丰巢柜',
        area: '阳光花园 5 栋',
        expectedTime: '今天下午 6 点前',
        exchange: '请喝奶茶',
        contact: '13800138001',
        publisher: '李大爷',
        status: 'open',
        createdAt: new Date(baseTime - dayMs * 1).toISOString(),
        updatedAt: new Date(baseTime - dayMs * 1).toISOString(),
      },
      {
        id: 'req_002',
        type: '拼车出行',
        description: '下周一早上拼车去高铁站',
        area: '翠苑小区 2 栋',
        expectedTime: '下周一 7:30',
        exchange: '平摊车费',
        contact: '13800138002',
        publisher: '王女士',
        status: 'open',
        createdAt: new Date(baseTime - dayMs * 2).toISOString(),
        updatedAt: new Date(baseTime - dayMs * 2).toISOString(),
      },
      {
        id: 'req_003',
        type: '借工具',
        description: '借一下电钻，装个置物架',
        area: '和平家园 7 栋',
        expectedTime: '这周末',
        exchange: '下次互助',
        contact: '13800138003',
        publisher: '陈叔叔',
        status: 'open',
        createdAt: new Date(baseTime - dayMs * 3).toISOString(),
        updatedAt: new Date(baseTime - dayMs * 3).toISOString(),
      },
      {
        id: 'req_004',
        type: '代买生活用品',
        description: '帮忙买点菜和日用品',
        area: '万达广场附近',
        expectedTime: '明天上午',
        exchange: '现金酬谢',
        contact: '13800138004',
        publisher: '赵阿姨',
        status: 'open',
        createdAt: new Date(baseTime - dayMs * 4).toISOString(),
        updatedAt: new Date(baseTime - dayMs * 4).toISOString(),
      },
      {
        id: 'req_005',
        type: '搬运重物',
        description: '帮忙搬个洗衣机上楼',
        area: '金色家园 3 栋',
        expectedTime: '本周六',
        exchange: '现金酬谢',
        contact: '13800138005',
        publisher: '孙先生',
        status: 'open',
        createdAt: new Date(baseTime - dayMs * 5).toISOString(),
        updatedAt: new Date(baseTime - dayMs * 5).toISOString(),
      },
    ],
    helpers: [
      {
        id: 'helper_001',
        type: '代取快递',
        area: '阳光花园 1 栋',
        availableTime: '工作日晚上',
        contact: '13900139001',
        publisher: '小张',
        note: '下班顺路可以帮忙取快递',
        createdAt: new Date(baseTime - dayMs * 2).toISOString(),
      },
    ],
    reviews: [],
  };
}

export function loadBoardState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createInitialState();
    }

    const parsed = JSON.parse(raw);
    return {
      ...createInitialState(),
      ...parsed,
      requests: Array.isArray(parsed.requests) ? parsed.requests : [],
      helpers: Array.isArray(parsed.helpers) ? parsed.helpers : [],
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
    };
  } catch {
    return createInitialState();
  }
}

export function saveBoardState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
