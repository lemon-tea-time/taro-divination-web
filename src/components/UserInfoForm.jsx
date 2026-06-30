import React from 'react';
import { zodiacSigns } from '../data/zodiacData.js';
import { mbtiTypes } from '../data/mbtiData.js';
import { wuxingElements } from '../data/wuxingData.js';

export default function UserInfoForm({ userInfo, onUpdate, onSubmit }) {
  const { zodiac, mbti, wuxing } = userInfo;
  const valid = zodiac && mbti && wuxing;
  return (
    <div style={{width:'100%',maxWidth:720,margin:'0 auto',padding:'40px 32px',animation:'fadeIn 0.8s ease-out'}}>
      <div style={{textAlign:'center',marginBottom:40}}>
        <div style={{fontSize:14,letterSpacing:6,color:'#b8a080',marginBottom:8}}>✦ 星 塔 占 卜 ✦</div>
        <h1 style={{fontSize:36,fontWeight:300,background:'linear-gradient(135deg,#e8dcca,#d4af37,#c8a87a)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',letterSpacing:4}}>开启你的星空之旅</h1>
        <p style={{color:'#8a7a6a',marginTop:12,fontSize:15}}>请录入你的基本信息，星盘将为你精准定制专属解读</p>
      </div>
      <Section label="十二星座">
        <div style={{display:'flex',flexWrap:'wrap',gap:8,justifyContent:'center'}}>
          {zodiacSigns.map(z=>(
            <button key={z.name} onClick={()=>onUpdate('zodiac',z.name)} style={{padding:'8px 18px',borderRadius:6,border:zodiac===z.name?'1.5px solid #d4af37':'1px solid rgba(180,160,140,0.15)',background:zodiac===z.name?'linear-gradient(135deg,rgba(212,175,55,0.1),rgba(180,140,100,0.06))':'rgba(255,255,255,0.02)',color:zodiac===z.name?'#d4af37':'#8a7a6a',cursor:'pointer',fontSize:14,fontFamily:'inherit',transition:'all 0.25s ease'}}>{z.name}</button>
          ))}
        </div>
      </Section>
      <Section label="MBTI 人格">
        <div style={{display:'flex',flexWrap:'wrap',gap:8,justifyContent:'center'}}>
          {mbtiTypes.map(m=>(
            <button key={m.code} onClick={()=>onUpdate('mbti',m.code)} style={{padding:'8px 18px',borderRadius:6,border:mbti===m.code?'1.5px solid #d4af37':'1px solid rgba(180,160,140,0.15)',background:mbti===m.code?'linear-gradient(135deg,rgba(212,175,55,0.1),rgba(180,140,100,0.06))':'rgba(255,255,255,0.02)',color:mbti===m.code?'#d4af37':'#8a7a6a',cursor:'pointer',fontSize:13,fontFamily:'inherit',transition:'all 0.25s ease'}}>{m.code}<br/><span style={{fontSize:10,opacity:0.5}}>{m.name}</span></button>
          ))}
        </div>
      </Section>
      <Section label="五行属性">
        <div style={{display:'flex',gap:12,flexWrap:'wrap',justifyContent:'center'}}>
          {wuxingElements.map(w=>(
            <button key={w.name} onClick={()=>onUpdate('wuxing',w.name)} style={{padding:'14px 32px',borderRadius:8,border:wuxing===w.name?'1.5px solid #d4af37':'1px solid rgba(180,160,140,0.2)',background:wuxing===w.name?'linear-gradient(135deg,rgba(212,175,55,0.12),rgba(200,168,122,0.08))':'rgba(255,255,255,0.03)',color:wuxing===w.name?'#d4af37':'#b8a080',cursor:'pointer',fontSize:16,fontFamily:'inherit',transition:'all 0.3s ease',display:'flex',flexDirection:'column',alignItems:'center',gap:4,minWidth:100}}>
              <span style={{fontSize:22}}>{w.name}</span>
              <span style={{fontSize:11,opacity:0.6}}>{w.traits.slice(0,2).join('、')}</span>
            </button>
          ))}
        </div>
      </Section>
      <div style={{textAlign:'center',marginTop:40}}>
        <button onClick={onSubmit} disabled={!valid} style={{padding:'16px 64px',borderRadius:8,border:'1px solid rgba(212,175,55,0.4)',background:valid?'linear-gradient(135deg,rgba(212,175,55,0.15),rgba(180,140,100,0.1))':'rgba(255,255,255,0.03)',color:valid?'#d4af37':'#5a4a3a',fontSize:17,fontFamily:'inherit',letterSpacing:3,cursor:valid?'pointer':'not-allowed',transition:'all 0.4s ease',opacity:valid?1:0.4}}>✦ 确认信息，进入占卜 ✦</button>
      </div>
    </div>
  );
}
function Section({label,children}){
  return <div style={{marginBottom:28}}><div style={{textAlign:'center',fontSize:13,letterSpacing:3,color:'#9a8a7a',marginBottom:14}}>— {label} —</div>{children}</div>;
}
