export const mbtiTypes = [
  { code: 'INTJ', name: '建筑师', traits: ['独立','战略思维','完美主义'], energy: 'i', focus: 'n', decision: 't', lifestyle: 'j' },
  { code: 'INTP', name: '逻辑学家', traits: ['分析','创造','好奇'], energy: 'i', focus: 'n', decision: 't', lifestyle: 'p' },
  { code: 'ENTJ', name: '指挥官', traits: ['果断','领导力','效率'], energy: 'e', focus: 'n', decision: 't', lifestyle: 'j' },
  { code: 'ENTP', name: '辩论家', traits: ['机智','灵活','挑战'], energy: 'e', focus: 'n', decision: 't', lifestyle: 'p' },
  { code: 'INFJ', name: '提倡者', traits: ['理想','洞察','共情'], energy: 'i', focus: 'n', decision: 'f', lifestyle: 'j' },
  { code: 'INFP', name: '调停者', traits: ['理想主义','真诚','创造力'], energy: 'i', focus: 'n', decision: 'f', lifestyle: 'p' },
  { code: 'ENFJ', name: '主人公', traits: ['魅力','鼓励','利他'], energy: 'e', focus: 'n', decision: 'f', lifestyle: 'j' },
  { code: 'ENFP', name: '竞选者', traits: ['热情','创意','社交'], energy: 'e', focus: 'n', decision: 'f', lifestyle: 'p' },
  { code: 'ISTJ', name: '物流师', traits: ['可靠','负责','传统'], energy: 'i', focus: 's', decision: 't', lifestyle: 'j' },
  { code: 'ISFJ', name: '守卫者', traits: ['体贴','务实','奉献'], energy: 'i', focus: 's', decision: 'f', lifestyle: 'j' },
  { code: 'ESTJ', name: '总经理', traits: ['高效','组织','直接'], energy: 'e', focus: 's', decision: 't', lifestyle: 'j' },
  { code: 'ESFJ', name: '执政官', traits: ['热情','合作','尽职'], energy: 'e', focus: 's', decision: 'f', lifestyle: 'j' },
  { code: 'ISTP', name: '鉴赏家', traits: ['冷静','动手','灵活'], energy: 'i', focus: 's', decision: 't', lifestyle: 'p' },
  { code: 'ISFP', name: '探险家', traits: ['艺术','敏感','温和'], energy: 'i', focus: 's', decision: 'f', lifestyle: 'p' },
  { code: 'ESTP', name: '企业家', traits: ['精力充沛','冒险','说服'], energy: 'e', focus: 's', decision: 't', lifestyle: 'p' },
  { code: 'ESFP', name: '表演者', traits: ['活力','社交','乐观'], energy: 'e', focus: 's', decision: 'f', lifestyle: 'p' },
];
export function getMBTIByCode(code) { return mbtiTypes.find(m => m.code === code); }
