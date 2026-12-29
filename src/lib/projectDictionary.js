// Canonical keys are project IDs from the work menu. Titles come from the project
// records. Keep earlier URLs separate from words used for natural-language search.
export const projectDictionary = {
  'vertical-precision-storage': {
    legacy: ['ufei-precision-cabinet'],
    names: ['立式柜', '立式高精度柜', 'UFEI 立式柜', 'UFEI precision cabinet', '优废立式柜'],
  },
  'horizontal-precision-storage': { names: ['卧式高精度柜', '固废称重'] },
  'horizontal-cabinet': { names: ['卧式柜'] },
  'wafer-crusher': { names: ['晶圆破碎机', '晶圆粉碎机'] },
  'smart-waste': { names: ['业务手提箱', '便携式业务手提箱', 'Portable Business Case'] },
  'miro-hardware': {
    legacy: ['capstone-device'],
    names: ['Miro 硬件', 'Miro 硬件设备', 'Miro AI 硬件', 'Miro 设备', 'Miro Hardware', 'Capstone', 'Capstone 设备概念', 'Capstone AI Device Concept'],
  },
  miro: {
    legacy: ['miro-governance'],
    names: ['Miro', 'Miro AI 演练系统', 'Miro 演练系统', 'Miro 治理文档', '演练系统', 'Miro 软件', 'Miro software', 'Miro AI', 'Miro Governance', 'Miro AI 治理文档'],
  },
  'tcm-kg': {
    legacy: ['tcm-systems'],
    names: ['中医', '知识图谱', 'TCM', '古籍方剂', '古籍方剂网络', '中医系统', 'Classical Formula Network'],
  },
  momenta: {
    slug: 'momenta-software',
    names: ['Momenta', 'Momenta AI', 'Momenta 软件', 'AI 音乐', '音乐交互', 'AI Music'],
  },
  'momenta-touch': {
    slug: 'momenta-hardware',
    names: ['Momenta Touch', 'Momenta AI 硬件', 'Momenta 硬件', 'Momenta 设备', 'Momenta hardware'],
  },
  palifood: { names: ['拍立食', '拍历史', '派历史', '食物识别', '健康反馈', 'Palifood', 'Pai Li Shi'] },
  sport: { names: ['WasteFlow', 'WasteFlow Reuse Agent', '设计复用', '方案复用', '设计复用智能体'] },
  'offer-quest': { names: ['Offer Quest', '求职学习', '求职地图', 'Job Learning Quest'] },
  'cross-ripple': { names: ['水疗', '水疗辅具', 'Watsu', '水疗穿戴辅具', 'Hydrotherapy'] },
  'cup-cup': { names: ['杯中杯', '饮水辅具', 'Drinking Aid'] },
  'heart-bracelet': { names: ['小米手表', 'Xiaomi Smartwatch', 'LS11-P'] },
  'opera-ruler': { names: ['川剧', '画戏', '云形板', '云形画尺', 'Sichuan Opera', 'Huaxi'] },
  'xiaomi-cmf': { names: ['骨传导', '小米骨传导耳机', 'Bone Conduction'] },
  'xiaomi-airdots-youth': { names: ['AirDots', '小米 AirDots'] },
  'cat-turntable': { names: ['复合转盘猫玩具', '复合转盘', '转盘猫玩具'] },
  cbs5502: { names: ['CBS5502', '词义消歧', 'Feel 词义消歧'] },
};

export const slugFor = id => projectDictionary[id]?.slug ?? id;

export function createProjectIndex(records, groups) {
  const byId = new Map(records.map(record => [record.id, record]));
  const routes = new Map();
  const ids = new Set();
  const names = new Map();
  for (const id of groups.flatMap(group => group.projectIds)) {
    if (!byId.has(id) || ids.has(id)) throw Error('Missing or repeated project ' + id);
    ids.add(id);
    const { legacy = [], names: aliases = [] } = projectDictionary[id] ?? {};
    for (const path of new Set([id, slugFor(id), ...legacy])) {
      if (routes.has(path)) throw Error('Conflicting project path ' + path);
      routes.set(path, id);
    }
    const { zh, en } = byId.get(id).title;
    for (const name of [zh, en, ...aliases]) {
      const key = normalize(name);
      if (!key || (names.has(key) && names.get(key) !== id)) throw Error('Conflicting project name ' + name);
      names.set(key, id);
    }
  }
  // Keep word boundaries in English requests, but accept variations like
  // MomentaTouch, Momenta Touch and momenta-touch.
  const patterns = Array.from(names, ([name, id]) => {
    const start = /^[a-z]/.test(name) ? '(?<![a-z])' : '';
    const end = /[a-z]$/.test(name) ? '(?![a-z])' : '';
    const pattern = Array.from(name, c => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join(String.raw`[\s·_-]*`);
    return { id, re: new RegExp(start + pattern + end, 'gu') };
  });
  return {
    projects: records.filter(record => ids.has(record.id)),
    resolve: path => routes.get(path),
    // A longer name subsumes its own prefix (Momenta Touch vs Momenta).
    // Retain both IDs when the question mentions two separate products.
    mentioned(query) {
      const text = query.normalize('NFKC').toLowerCase();
      const hits = [];
      for (const { id, re } of patterns) {
        for (const match of text.matchAll(re)) {
          hits.push({ id, start: match.index, end: match.index + match[0].length });
        }
      }
      return new Set(hits.filter(hit => !hits.some(other =>
        hit !== other && other.start <= hit.start && other.end >= hit.end
      )).map(hit => hit.id));
    },
  };
}

function normalize(value) {
  return value.normalize('NFKC').toLowerCase().replace(/[\s·_-]+/g, '');
}
