export const zodiacSigns = [
  { name: '白羊座', dates: '3.21-4.19', element: '火', planet: '火星', traits: ['勇敢','直率','热情','冲动'] },
  { name: '金牛座', dates: '4.20-5.20', element: '土', planet: '金星', traits: ['稳重','固执','务实','审美'] },
  { name: '双子座', dates: '5.21-6.21', element: '风', planet: '水星', traits: ['好奇','善变','沟通','聪明'] },
  { name: '巨蟹座', dates: '6.22-7.22', element: '水', planet: '月亮', traits: ['敏感','顾家','直觉','保护'] },
  { name: '狮子座', dates: '7.23-8.22', element: '火', planet: '太阳', traits: ['自信','慷慨','骄傲','创造力'] },
  { name: '处女座', dates: '8.23-9.22', element: '土', planet: '水星', traits: ['细致','分析','完美','务实'] },
  { name: '天秤座', dates: '9.23-10.23', element: '风', planet: '金星', traits: ['平衡','优雅','犹豫','社交'] },
  { name: '天蝎座', dates: '10.24-11.22', element: '水', planet: '冥王星', traits: ['深刻','神秘','执着','洞察'] },
  { name: '射手座', dates: '11.23-12.21', element: '火', planet: '木星', traits: ['乐观','自由','冒险','幽默'] },
  { name: '摩羯座', dates: '12.22-1.19', element: '土', planet: '土星', traits: ['坚韧','务实','野心','自律'] },
  { name: '水瓶座', dates: '1.20-2.18', element: '风', planet: '天王星', traits: ['创新','独立','理性','叛逆'] },
  { name: '双鱼座', dates: '2.19-3.20', element: '水', planet: '海王星', traits: ['梦幻','共情','艺术','敏感'] },
];
export function getZodiacByName(name) {
  return zodiacSigns.find(z => z.name === name);
}
