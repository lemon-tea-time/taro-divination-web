export const wuxingElements = [
  { name: '金', traits: ['果断','刚毅','精准','决断'], color: '#D4AF37', direction: '西', season: '秋', organ: '肺、大肠', emotion: '悲伤→勇气', description: '金行之人，意志坚定，有决断力。如金属般刚硬纯粹，追求精益求精。' },
  { name: '木', traits: ['生长','包容','仁爱','扩展'], color: '#2D8B57', direction: '东', season: '春', organ: '肝、胆', emotion: '愤怒→仁慈', description: '木行之人，仁厚温和，有生长力。如树木般向上伸展，包容万物。' },
  { name: '水', traits: ['智慧','流动','适应','深邃'], color: '#1E88E5', direction: '北', season: '冬', organ: '肾、膀胱', emotion: '恐惧→智慧', description: '水行之人，智慧深沉，善于变通。如流水般随形就势，内涵丰富。' },
  { name: '火', traits: ['热情','行动','光明','变革'], color: '#E53935', direction: '南', season: '夏', organ: '心、小肠', emotion: '急躁→喜悦', description: '火行之人，热烈主动，充满感染力。如火焰般明亮温暖，推动变革。' },
  { name: '土', traits: ['稳定','包容','务实','守信'], color: '#8D6E63', direction: '中', season: '长夏', organ: '脾、胃', emotion: '思虑→信任', description: '土行之人，稳重踏实，承载万物。如大地般深厚包容，值得信赖。' },
];
export function getWuxingByName(name) { return wuxingElements.find(w => w.name === name); }
