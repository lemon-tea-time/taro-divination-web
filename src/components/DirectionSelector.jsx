import React from 'react';
const dirs = [
  {key:'生活状态',icon:'☯',desc:'审视当下的整体状态与平衡',color:'#7a9a7a'},
  {key:'工作事业',icon:'⚔',desc:'探索职业方向与事业机遇',color:'#b8a070'},
  {key:'感情人际',icon:'♥',desc:'照见情感关系与心灵连接',color:'#c08080'},
  {key:'自我成长',icon:'✦',desc:'深挖内在潜能与生命使命',color:'#a080c0'},
  {key:'金钱财运',icon:'◎',desc:'洞察财富能量与物质丰盛',color:'#c0a050'},
];
export default function DirectionSelector({selected,onSelect}){
  return (
    <div style={{width:'100%',maxWidth:800,margin:'0 auto',padding:'40px 24px',animation:'fadeIn 1s ease-out'}}>
      <div style={{textAlign:'center',marginBottom:36}}>
        <div style={{fontSize:14,letterSpacing:6,color:'#b8a080',marginBottom:8}}>✦ 第 二 步 ✦</div>
        <h2 style={{fontSize:28,fontWeight:300,color:'#e8dcca',letterSpacing:3}}>选择占卜方向</h2>
        <p style={{color:'#8a7a6a',marginTop:10,fontSize:14}}>你想在哪一领域获得星空的指引？</p>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:16}}>
        {dirs.map(d=>(
          <button key={d.key} onClick={()=>onSelect(d.key)}
            style={{padding:'28px 20px',borderRadius:12,border:selected===d.key?'1.5px solid #d4af37':'1px solid rgba(180,160,140,0.12)',background:selected===d.key?'linear-gradient(135deg,rgba(212,175,55,0.08),rgba(180,140,100,0.04))':'rgba(255,255,255,0.02)',cursor:'pointer',textAlign:'center',transition:'all 0.35s ease',fontFamily:'inherit',backdropFilter:'blur(4px)'}}>
            <div style={{fontSize:36,marginBottom:10}}>{d.icon}</div>
            <div style={{fontSize:16,color:selected==d.key?'#d4af37':'#e8dcca',marginBottom:6,letterSpacing:2}}>{d.key}</div>
            <div style={{fontSize:12,color:'#8a7a6a',lineHeight:1.5}}>{d.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
