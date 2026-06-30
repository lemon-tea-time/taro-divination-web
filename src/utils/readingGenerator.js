import { getZodiacByName } from '../data/zodiacData.js';
import { getMBTIByCode } from '../data/mbtiData.js';
import { getWuxingByName } from '../data/wuxingData.js';
import { CARD_STYLES } from '../data/cardArt.js';

const KW = {
  '生活状态':['生活节奏','身心健康','环境适应','日常平衡','习惯模式'],
  '工作事业':['职业方向','发展机遇','团队协作','领导力','成就感'],
  '感情人际':['情感关系','沟通模式','亲密连接','社交能量','共情力'],
  '自我成长':['内在探索','潜能开发','心灵蜕变','认知升级','生命使命'],
  '金钱财运':['财富能量','投资机遇','价值观','物质安全感','丰盛意识'],
};

// 星座×五行 能量映射
const astroWuxing = {
  '白羊座':'火','狮子座':'火','射手座':'火',
  '金牛座':'土','处女座':'土','摩羯座':'土',
  '双子座':'风','天秤座':'风','水瓶座':'风',
  '巨蟹座':'水','天蝎座':'水','双鱼座':'水',
};

export function generateReading(userInfo, cards, orientations) {
  const { zodiac, mbti, wuxing, direction } = userInfo;
  const zd = getZodiacByName(zodiac);
  const md = getMBTIByCode(mbti);
  const wd = getWuxingByName(wuxing);
  const kw = KW[direction] || KW['自我成长'];
  const astroElem = astroWuxing[zodiac] || '火';

  // 1. 牌面总览 — 三张牌的核心故事线
  const storyArc = buildStoryArc(cards, orientations, zd, md, wd, direction, kw);

  // 2. 表面困境与隐藏的内心诉求
  const surfaceVsDeep = buildSurfaceDeep(cards, orientations, zd, md, wd, direction);

  // 3. 能量分析 — 元素协调 + 五行生克
  const energyAnalysis = buildEnergyAnalysis(cards, zd, wd, astroElem);

  // 4. 星座×MBTI×五行 深度融合解读
  const fusionReading = buildFusionReading(cards, orientations, zd, md, wd, direction);

  // 5. 时间能量周期指引
  const timeGuidance = buildTimeGuidance(cards, orientations, direction);

  // 6. 可落地的行动建议
  const advice = buildAdvice(cards, orientations, wd, direction);

  // 7. 能量关系
  const elementHarmony = { harmony: energyAnalysis.harmony, dominant: energyAnalysis.dominant, elementCount: energyAnalysis.counts };

  return {
    cardReadings: cards.map((card,i)=>({card,orient:orientations[i],meaning:{
      baseMeaning:'',
      zodiacLayer:'',
      mbtiLayer:'',
      wuxingLayer:'',
      detail:''
    }})),
    summary: storyArc,
    advice: [...advice, buildDisclaimer()],
    elementHarmony,
    // 新增字段供 ReadingResult 使用
    _surfaceVsDeep: surfaceVsDeep,
    _fusionReading: fusionReading,
    _timeGuidance: timeGuidance,
    _energyAnalysis: energyAnalysis,
    _direction: direction,
    _zodiac: zodiac,
    _mbti: mbti,
    _wuxing: wuxing,
  };
}

// === 1. 故事线 ===
function buildStoryArc(cards, orients, zd, md, wd, dir, kw) {
  const names = cards.map((c,i)=>`《${c.name}》`).join('、');
  const pos = orients.filter(o=>o==='正位').length;
  const total = orients.length;
  const tone = pos >= 2 ? '整体能量偏向积极敞开' : pos === 1 ? '能量有正有逆，呈现一种张力中的平衡' : '能量偏内敛收敛';

  // 核心主题提炼
  const themes = cards.map(c => {
    const style = CARD_STYLES[c.id];
    return style ? style.kw : c.meaning.split('、')[0];
  });
  const themeStr = themes.join(' → ');

  let zodiacLayer = '';
  if (zd) {
    const traits = zd.traits.slice(0,3).join('、');
    zodiacLayer = `你${zd.name}的${traits}特质，让你对当下的局面有着独特的感知方式。这次抽牌的能量色彩，与你的星座底色相互呼应。`;
  }

  let mbtiLayer = '';
  if (md) {
    mbtiLayer = `作为${md.code}（${md.name}）类型的你，面对眼前这些牌面时，你习惯用${md.decision==='t'?'理性逻辑':'感性直觉'}去理解——这本身没有对错，但或许可以试着让两种模式都为你所用。`;
  }

  let wuxingLayer = '';
  if (wd) {
    wuxingLayer = `你五行属${wd.name}（${wd.traits.slice(0,2).join('、')}），这份底色决定了你面对变化时的本能反应模式。牌面的${cards.map(c=>c.element||'火').join('、')}元素正在与你内在的${wd.name}能量交织共振。`;
  }

  return `你所抽取的三张牌——${names}，依次呈现「${themeStr}」的能量脉络。${tone}。

${zodiacLayer}
${mbtiLayer}
${wuxingLayer}

这三张牌不是孤立的预言，而是你当下生命状态的一面镜子——它们映照出你在「${dir}」这个维度上，正在经历的蜕变与成长。`;
}

// === 2. 表面困境与隐藏诉求 ===
function buildSurfaceDeep(cards, orients, zd, md, wd, dir) {
  const items = [];
  cards.forEach((card, i) => {
    const orient = orients[i];
    const isUpright = orient === '正位';
    const style = CARD_STYLES[card.id] || { kw: card.meaning };

    let surface = '';
    let deep = '';

    // 每个牌面生成表面困境与隐藏诉求
    if (card.id <= 21) {
      const surfaceTemplates = [
        `表面上看，${card.name}牌的出现似乎在问你关于「${style.kw.split('、')[0]}」的课题——你可能正在纠结某个具体的选择，或者在某个模式里反复打转。`,
        `外人看来，你可能显得${isUpright?'从容自若':'有些困惑'}，但只有你知道，内心深处有个关于「${style.kw.split('、')[0]}」的声音一直在回荡。`,
        `这张${card.name}牌揭示的表层议题是「${style.kw}」——你在现实中正面对与此相关的情境或抉择。`,
      ];
      surface = surfaceTemplates[i % surfaceTemplates.length];

      const deepTemplates = [
        `而在这层焦虑之下，你真正渴望的是——被看见、被理解，或者说，被自己真正地接纳。你需要的不是一个标准答案，而是允许自己按照本来的节奏生长。`,
        `透过${card.name}的表象，你内心深处的真实需求是：找回对生活的掌控感与确定感。你并非真的害怕改变，你害怕的是在改变中迷失自己。`,
        `隐藏在这张牌背后的是你内心未被言说的期待——你希望自己的生活不只是"过得去"，而是真正地活出属于自己的意义感。`,
      ];
      deep = deepTemplates[i % deepTemplates.length];
    } else {
      surface = `这张${card.name}牌指向一个你在现实中正在面对的具体情境——关于「${card.meaning}」的课题正在你的生活中展开。`;
      deep = `而更深层来看，你真正在寻找的，是在这个情境中不丢失自己。你想要既应对好外部的要求，又保持内心的真实。`;
    }

    // 融入 MBTI 视角
    let mbtiReflection = '';
    if (md) {
      if (md.decision === 't' && md.energy === 'i') {
        mbtiReflection = `作为偏内向思考型的你，可能习惯先自己消化这些感受，但有时候把内心的话说出来，反而能让思路更清晰。`;
      } else if (md.decision === 'f' && md.energy === 'e') {
        mbtiReflection = `你习惯通过与他人交流来整理思绪，这本身是很好的方式。只是记得在倾听他人之前，先倾听自己内心的声音。`;
      } else {
        mbtiReflection = `你的${md.code}人格特质让你面对这类课题时，会${md.decision==='t'?'先分析后感受':'先感受后分析'}——这两种模式没有优劣，认识到自己的倾向本身就是一种觉察。`;
      }
    }

    items.push({ surface, deep, mbtiReflection, card: card.name, orient });
  });

  return items;
}

// === 3. 能量分析 ===
function buildEnergyAnalysis(cards, zd, wd, astroElem) {
  const elements = cards.map(c => c.element || '火');
  const counts = {};
  elements.forEach(e => counts[e] = (counts[e]||0) + 1);

  const dominant = Object.entries(counts).sort((a,b)=>b[1]-a[1])[0]?.[0] || '火';

  let harmony = '平衡';
  const elf = { '火':'土','土':'金','金':'水','水':'木','木':'火' };
  const elc = { '火':'水','水':'火','土':'木','木':'土','金':'火' };

  if (astroElem && wd) {
    if (elc[astroElem] === wd.name) harmony = '相克（克制中蕴含转化）';
    else if (elf[astroElem] === wd.name) harmony = '相生（能量相互滋养）';
    else if (astroElem === wd.name) harmony = '同频（能量叠加增强）';
    else harmony = '相生（五行流转顺畅）';
  }

  let interpretation = `牌面中${elements.join('、')}元素能量突出，其中「${dominant}」元素为你当下的主导能量。`;
  if (wd) {
    interpretation += `你五行属${wd.name}，与「${dominant}」元素形成${harmony}的关系。${harmony.includes('相生')||harmony.includes('同频')?'这意味着你的内在能量与牌面能量相互支持，是一个有利于行动与整合的时期。':'这意味着你正处在一个内在调整与转化的阶段——看似冲突的能量，恰恰是成长所需要的张力。'}`;
  }

  return { dominant, harmony, counts, interpretation };
}

// === 4. 深度融合解读 ===
function buildFusionReading(cards, orients, zd, md, wd, dir) {
  const sections = [];

  // 篇章1: 内在动机
  let motivation = '';
  if (md && zd) {
    const decisionStyle = md.decision === 't' ? '理性判断' : '情感价值';
    const energyStyle = md.energy === 'e' ? '向外探索' : '向内沉淀';
    motivation = `你的${md.code}人格（${md.name}）决定了你倾向于用${decisionStyle}驱动行动，以${energyStyle}的方式获取能量。而${zd.name}赋予你的${zd.traits.slice(0,2).join('、')}特质，让这些动力在你身上呈现出独特的面貌——你不是在模仿任何人的生活脚本，你是在用自己的方式书写。`;
  } else {
    motivation = `每个人的内在动机都是独特的。你此刻面对的选择，看似是关于外部世界的决定，实则是关于你如何定义自己的回答。`;
  }
  sections.push({ title: '你的内在驱动力', content: motivation });

  // 篇章2: 关系与行为模式
  let behavior = '';
  if (wd && zd) {
    behavior = `五行属${wd.name}（${wd.traits.slice(0,2).join('、')}）的底色，加上${zd.name}的${zd.traits.slice(0,2).join('、')}特质，共同塑造了你在「${dir}」领域中的行为模式——`;
    if (wd.name === '火') behavior += '你倾向于主动出击，用热情推动事物发展，但也要留意不要让冲动盖过深思熟虑。';
    else if (wd.name === '水') behavior += '你善于感知情绪流动，用直觉判断局势，但需要建立更清晰的边界来保护自己的能量。';
    else if (wd.name === '土') behavior += '你稳扎稳打，靠积累与坚持取得进展，但偶尔也需要放下安全感去拥抱不确定性。';
    else if (wd.name === '金') behavior += '你追求精准与极致，对品质有很高的要求，但要记得完美主义有时会成为行动力的阻碍。';
    else if (wd.name === '木') behavior += '你有很强的生长力与包容性，善于在变化中找到机会，但需要注意不要过度扩张而忽略根基。';
  } else {
    behavior = `你在「${dir}」中的行为模式，映射着你内心深处的信念系统——那些你或许已经习以为常、但它们依然深刻塑造你每一个选择的底层逻辑。`;
  }
  sections.push({ title: '行为模式与关系映射', content: behavior });

  // 篇章3: 前行的方向与可能
  let direction = '';
  const cardsNames = cards.map(c => `《${c.name}》`).join('、');
  direction = `${cardsNames}这三张牌不是告诉你"将会发生什么"，而是邀请你思考"你想要创造什么"。结合你的星座、人格与五行特质，这张牌阵指向的是一条自我认知的深化之路——不是让你成为别人，而是让你更清晰地成为自己。在「${dir}」这个领域，你需要的不是更多外部的声音，而是回到内心，问自己：什么对此刻的我来说，是真正重要的？`;
  sections.push({ title: '前行的方向', content: direction });

  return sections;
}

// === 5. 时间能量周期指引 ===
function buildTimeGuidance(cards, orients, dir) {
  const posCount = orients.filter(o => o === '正位').length;

  const sevenDays = posCount >= 2
    ? '接下来7天是能量较为明朗的窗口期。你做出的每一个小决定，都可能在短期内看到回响。适合主动推进、表达、尝试。'
    : '接下来7天适合以观察和调整为主。不必急于做重大决定，先让信息与感受沉淀，你会发现更清晰的路径自然浮现。';

  const oneMonth = posCount >= 2
    ? '未来一个月内，你正在酝酿的变化会逐步显现。保持开放的心态，不要因为暂时的顺利而放松自我觉察的节奏。'
    : '未来一个月是重要的酝酿期。你正在经历的"不确定感"，恰恰是为下一阶段的清晰做准备。给自己多一点耐心。';

  const oneYear = posCount >= 2
    ? '以一年的时间跨度来看，你现在所处的这个节点，很可能会被未来的你视作一个重要的转折点。你此刻的选择，正在塑造你未来想要成为的那个人。'
    : '把视线拉长到一年，你会发现眼前的困扰不过是漫长旅程中的一个路标。你此刻的坚持与自省，会在未来的某个时刻给出答案。';

  return { sevenDays, oneMonth, oneYear };
}

// === 6. 行动建议 ===
function buildAdvice(cards, orients, wd, dir) {
  const advices = [];
  cards.forEach((card, i) => {
    const isUpright = orients[i] === '正位';
    const style = CARD_STYLES[card.id] || { kw: card.meaning, sym: '?' };
    const kw = style.kw.split('、')[0];

    if (isUpright) {
      advices.push(`✦ ${card.name} · 正向能量：当下的你与「${kw}」的能量同频共振。建议你在接下来的一周里，有意识地关注与这个主题相关的灵感与机遇——它们往往以不起眼的方式出现。`);
    } else {
      advices.push(`✦ ${card.name} · 反思能量：逆位不代表"不好"，而是一个温和的提醒——在「${kw}」这个层面，或许有些旧模式正在等待被重新审视。试着用旁观者的视角看看自己的惯性反应。`);
    }

    // 每天/每周行动
    if (i === 0) {
      advices.push(`  每日行动：每天早晨花1分钟，深呼吸三次，问自己「今天我在${kw}层面可以做的一件小事是什么？」`);
    } else if (i === 1) {
      advices.push(`  每周行动：在本周选择一个不被打扰的时刻，花10分钟写下你对「${kw}」的真实感受——不评判，只是如实记录。`);
    } else {
      advices.push(`  七日实验：在接下来7天里，尝试一个与「${kw}」相关的小实验——做一件你平时不会做的事，然后观察自己的感受变化。`);
    }
  });

  // 五行小贴士
  if (wd) {
    const tips = {
      '火':'本周试着每天留出15分钟不做任何"产出"的事——只是散步、发呆或听音乐，给内在的火一些休息的空间。',
      '水':'你容易吸收他人的情绪能量，记得每天给自己一段独处的时间，做一次简单的"能量清洗"——洗个热水澡、听一段流水声、或者只是静静地喝一杯水。',
      '土':'在追求稳定与安全的同时，本周可以尝试一件超出日常舒适区的小事——哪怕只是走一条不同的路回家。',
      '金':'注意不要对自己要求过高。本周的练习是：接纳一次"不够完美"的结果，观察它带来的感受，而不是急着去修正它。',
      '木':'你有很强的扩展力，但本周建议你刻意放慢节奏——扎根比生长更重要。检查一下你的精力分配，确认哪些是真正重要的事。',
    };
    advices.push(`✦ 五行·${wd.name}能量提示：${tips[wd.name] || '留意你自己的能量状态，在行动中找到属于你的节奏。'}`);
  }

  return advices;
}

// === 7. 温馨提示 ===
function buildDisclaimer() {
  return '— — — ✦ 温 馨 提 示 ✦ — — —\n\n本次塔罗解读纯属娱乐参考，命运走向始终掌握在自己手中。请不要将人生所有选择与赌注寄托在塔罗结果之上。占卜的真正价值，是借助星座、MBTI、五行与牌面能量，加深自我认知，帮你梳理思路、规划方向。最终的抉择与行动，依然需要依靠你自身。愿你带着觉察前行，既不盲从命运，也不辜负自己的选择。';
}