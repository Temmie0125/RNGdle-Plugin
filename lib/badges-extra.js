// 本地扩展徽章：明日方舟梗数字 325 / 799 及其衍生数字
// 判定与计分规则与源站徽章一致：
//   - contains：十进制字符串中包含指定片段，命中数与贡献高亮位对齐源站 getContributors
//   - exact：整个数字恰好等于指定片段
//   - 同一 family 只取最高分计入 EP，其余命中标记为已收集
// 分数 = round(100000100 / 0~1,000,000 中命中的数字个数)，与源站 SCORES 算法一致

const whole = () => ({ type: 'whole' })

function containsBadge (id, text, meta) {
  return {
    id,
    label: meta.label,
    description: meta.description,
    emoji: meta.emoji,
    ...(meta.family && { family: meta.family }),
    check: (num, str) => str.includes(text),
    getContributors: (num, str) => {
      const start = str.indexOf(text)
      return start >= 0 ? { type: 'range', start, end: start + text.length } : null
    },
    tests: { match: meta.match || [], reject: meta.reject || [] },
    contributorTests: { cases: meta.contributorCases || [] },
  }
}

function exactBadge (id, text, meta) {
  return {
    id,
    label: meta.label,
    description: meta.description,
    emoji: meta.emoji,
    ...(meta.family && { family: meta.family }),
    check: (num, str) => str === text,
    getContributors: whole,
    tests: { match: meta.match || [], reject: meta.reject || [] },
    contributorTests: { cases: meta.contributorCases || [] },
  }
}

export const EXTRA_BADGES = [
  // ---- 325：魔法ZC目录「仙术杯五届 325 分」 ----
  containsBadge('ZC_325', '325', {
    label: '325',
    description: 'Contains "325" (ZC\'s 仙术杯 score).',
    emoji: '🫠',
    family: 'ZC_325',
    match: [325, 1325, 3250, 10325, 325325],
    reject: [32, 35, 352, 235, 3525],
    contributorCases: [
      { input: 325, expected: { type: 'range', start: 0, end: 3 } },
      { input: 1325, expected: { type: 'range', start: 1, end: 4 } },
    ],
  }),
  exactBadge('ZC_325_EXACT', '325', {
    label: 'Exact 325',
    description: 'Exactly "325".',
    emoji: '🫠',
    family: 'ZC_325',
    match: [325, 325, 325],
    reject: [3250, 1325, 32, 35, 325325],
    contributorCases: [{ input: 325, expected: { type: 'whole' } }],
  }),
  exactBadge('ZC_325_DOUBLE', '325325', {
    label: '325325',
    description: 'Exactly "325325".',
    emoji: '🫠',
    family: 'ZC_325',
    match: [325325, 325325, 325325],
    reject: [32532, 3253250, 325, 3250],
    contributorCases: [{ input: 325325, expected: { type: 'whole' } }],
  }),
  containsBadge('ZC_0325', '0325', {
    label: '0325',
    description: 'Contains "0325" (the 嘉年华 lottery number).',
    emoji: '🎟️',
    family: 'ZC_325',
    match: [10325, 20325, 103250, 100325],
    reject: [325, 3250, 325325, 103205],
    contributorCases: [
      { input: 10325, expected: { type: 'range', start: 1, end: 5 } },
      { input: 103250, expected: { type: 'range', start: 1, end: 5 } },
    ],
  }),

  // ---- 799：血狼破军「提丰二技能对单 DPS 799」 ----
  containsBadge('TYPHON_799', '799', {
    label: '799',
    description: 'Contains "799" (Typhon\'s DPS meme).',
    emoji: '🏹',
    family: 'TYPHON_799',
    match: [799, 1799, 7990, 10799, 799799],
    reject: [79, 797, 779, 978],
    contributorCases: [
      { input: 799, expected: { type: 'range', start: 0, end: 3 } },
      { input: 1799, expected: { type: 'range', start: 1, end: 4 } },
    ],
  }),
  exactBadge('TYPHON_799_EXACT', '799', {
    label: 'Exact 799',
    description: 'Exactly "799".',
    emoji: '🏹',
    family: 'TYPHON_799',
    match: [799, 799, 799],
    reject: [7990, 1799, 79, 797, 799799],
    contributorCases: [{ input: 799, expected: { type: 'whole' } }],
  }),
  exactBadge('TYPHON_799_DOUBLE', '799799', {
    label: '799799',
    description: 'Exactly "799799".',
    emoji: '🏹',
    family: 'TYPHON_799',
    match: [799799, 799799, 799799],
    reject: [79979, 7997990, 799, 7990],
    contributorCases: [{ input: 799799, expected: { type: 'whole' } }],
  }),
  containsBadge('TYPHON_1599', '1599', {
    label: '1599',
    description: 'Contains "1599" (Typhon\'s full single-target DPS).',
    emoji: '🏹',
    family: 'TYPHON_799',
    match: [1599, 11599, 15990, 159900],
    reject: [159, 599, 1598, 1699, 799],
    contributorCases: [
      { input: 1599, expected: { type: 'range', start: 0, end: 4 } },
      { input: 11599, expected: { type: 'range', start: 1, end: 5 } },
    ],
  }),
  exactBadge('TYPHON_1599_EXACT', '1599', {
    label: 'Exact 1599',
    description: 'Exactly "1599".',
    emoji: '🏹',
    family: 'TYPHON_799',
    match: [1599, 1599, 1599],
    reject: [15990, 11599, 159, 599, 159900],
    contributorCases: [{ input: 1599, expected: { type: 'whole' } }],
  }),
  containsBadge('TYPHON_7999', '7999', {
    label: '7999',
    description: 'Contains "7999" (祥子三技能 DPS, one digit more than Typhon).',
    emoji: '🎹',
    family: 'TYPHON_799',
    match: [7999, 17999, 79990, 799900],
    reject: [799, 7990, 7998, 7899, 79989],
    contributorCases: [
      { input: 7999, expected: { type: 'range', start: 0, end: 4 } },
      { input: 17999, expected: { type: 'range', start: 1, end: 5 } },
    ],
  }),
  exactBadge('TYPHON_7999_EXACT', '7999', {
    label: 'Exact 7999',
    description: 'Exactly "7999".',
    emoji: '🎹',
    family: 'TYPHON_799',
    match: [7999, 7999, 7999],
    reject: [79990, 17999, 799, 7990, 799900],
    contributorCases: [{ input: 7999, expected: { type: 'whole' } }],
  }),
]

// 命中数（0~1,000,000 区间）→ EP 与概率（与源站 SCORES / PROBABILITY 同格式）
export const EXTRA_SCORES = {
  ZC_325: 25006,            // 3999 个
  ZC_325_EXACT: 100000100,  // 1 个
  ZC_325_DOUBLE: 100000100, // 1 个
  ZC_0325: 529101,          // 189 个
  TYPHON_799: 25006,        // 3999 个
  TYPHON_799_EXACT: 100000100,  // 1 个
  TYPHON_799_DOUBLE: 100000100, // 1 个
  TYPHON_1599: 333334,      // 300 个
  TYPHON_1599_EXACT: 100000100, // 1 个
  TYPHON_7999: 333334,      // 300 个
  TYPHON_7999_EXACT: 100000100, // 1 个
}

export const EXTRA_PROBABILITY = {
  ZC_325: '0.40%',
  ZC_325_EXACT: '1.00e-4%',
  ZC_325_DOUBLE: '1.00e-4%',
  ZC_0325: '0.02%',
  TYPHON_799: '0.40%',
  TYPHON_799_EXACT: '1.00e-4%',
  TYPHON_799_DOUBLE: '1.00e-4%',
  TYPHON_1599: '0.03%',
  TYPHON_1599_EXACT: '1.00e-4%',
  TYPHON_7999: '0.03%',
  TYPHON_7999_EXACT: '1.00e-4%',
}
