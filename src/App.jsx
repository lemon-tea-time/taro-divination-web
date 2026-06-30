import React,{useState,useCallback,useRef,useEffect} from 'react';
import StarBackground from './components/StarBackground.jsx';
import UserInfoForm from './components/UserInfoForm.jsx';
import DirectionSelector from './components/DirectionSelector.jsx';
import TarotCard from './components/TarotCard.jsx';
import ReadingResult from './components/ReadingResult.jsx';
import {generateReading} from './utils/readingGenerator.js';
import './App.css';

const STEPS={INFO:'info',DIRECTION:'direction',DRAW:'draw',READING:'reading'};
const MAJOR_CARDS = [
  {id:0,name:'愚人',nameEn:'The Fool',element:'风',meaning:'新的开始、冒险'},
  {id:1,name:'魔术师',nameEn:'The Magician',element:'风',meaning:'创造力、技能'},
  {id:2,name:'女祭司',nameEn:'The High Priestess',element:'水',meaning:'直觉、潜意识'},
  {id:3,name:'女皇',nameEn:'The Empress',element:'土',meaning:'丰饶、滋养'},
  {id:4,name:'皇帝',nameEn:'The Emperor',element:'火',meaning:'权威、稳定'},
  {id:5,name:'教皇',nameEn:'The Hierophant',element:'土',meaning:'传统、智慧'},
  {id:6,name:'恋人',nameEn:'The Lovers',element:'风',meaning:'选择、爱情'},
  {id:7,name:'战车',nameEn:'The Chariot',element:'水',meaning:'胜利、意志'},
  {id:8,name:'力量',nameEn:'Strength',element:'火',meaning:'勇气、耐心'},
  {id:9,name:'隐士',nameEn:'The Hermit',element:'土',meaning:'内省、智慧'},
  {id:10,name:'命运之轮',nameEn:'Wheel of Fortune',element:'火',meaning:'转变、机遇'},
  {id:11,name:'正义',nameEn:'Justice',element:'风',meaning:'公平、因果'},
  {id:12,name:'倒吊人',nameEn:'The Hanged Man',element:'水',meaning:'放下、换位'},
  {id:13,name:'死神',nameEn:'Death',element:'水',meaning:'终结、新生'},
  {id:14,name:'节制',nameEn:'Temperance',element:'火',meaning:'平衡、调和'},
  {id:15,name:'恶魔',nameEn:'The Devil',element:'土',meaning:'束缚、执念'},
  {id:16,name:'高塔',nameEn:'The Tower',element:'火',meaning:'剧变、觉醒'},
  {id:17,name:'星星',nameEn:'The Star',element:'风',meaning:'希望、灵感'},
  {id:18,name:'月亮',nameEn:'The Moon',element:'水',meaning:'恐惧、幻觉'},
  {id:19,name:'太阳',nameEn:'The Sun',element:'火',meaning:'喜悦、成功'},
  {id:20,name:'审判',nameEn:'Judgement',element:'火',meaning:'重生、觉醒'},
  {id:21,name:'世界',nameEn:'The World',element:'土',meaning:'圆满、成就'},
];
function getCardByIndex(i){return MAJOR_CARDS[i%MAJOR_CARDS.length];}

export default function App(){
  const [step,setStep]=useState(STEPS.INFO);
  const [userInfo,setUserInfo]=useState({zodiac:'',mbti:'',wuxing:'',direction:''});
  const [reading,setReading]=useState(null);

  const update=(f,v)=>setUserInfo(p=>({...p,[f]:v}));
  const goDir=()=>setStep(STEPS.DIRECTION);
  const goDraw=(d)=>{update('direction',d);setStep(STEPS.DRAW);};
  const goRestart=()=>{setStep(STEPS.INFO);setReading(null);setUserInfo({zodiac:'',mbti:'',wuxing:'',direction:''});};

  const handleDrawComplete=useCallback((cards,ors)=>{
    const cardsData=cards.map(c=>getCardByIndex(c.cardIndex));
    setTimeout(()=>{
      const result=generateReading(userInfo,cardsData,ors);
      setReading(result);
      setStep(STEPS.READING);
    },2500);
  },[userInfo]);

  return (
    <div className="app-container">
      <StarBackground/>
      <div className="nav-dots">
        {[{s:'info',l:'信息'},{s:'direction',l:'方向'},{s:'draw',l:'抽牌'},{s:'reading',l:'解读'}].map((item,i)=>{
          const order=['info','direction','draw','reading'];
          const ci=order.indexOf(step),si=order.indexOf(item.s);
          return <div key={item.s} className="nav-dot-item"><div className={'nav-dot '+(si<=ci?'past':'')+(step===item.s?' active':'')}>{si<=ci?'✦':i+1}</div><div className={'nav-label'+(step===item.s?' active':'')}>{item.l}</div></div>;
        })}
      </div>
      <div className="page-content">
        {step===STEPS.INFO&&<UserInfoForm userInfo={userInfo} onUpdate={update} onSubmit={goDir}/>}
        {step===STEPS.DIRECTION&&<DirectionSelector selected={userInfo.direction} onSelect={goDraw}/>}
        {step===STEPS.DRAW&&<CardShuffleArea userInfo={userInfo} onCardsDrawn={handleDrawComplete}/>}
        {step===STEPS.READING&&reading&&<ReadingResult reading={reading} userInfo={userInfo} onRestart={goRestart}/>}
      </div>
      <div className="footer-sig"><span>星塔 · 星空塔罗占卜</span><span style={{opacity:0.3}}>✦</span><span>倾听星辰的指引</span></div>
    </div>
  );
}

function CardShuffleArea({userInfo,onCardsDrawn}){
  const [phase,setPhase]=useState('shuffle');
  const [count,setCount]=useState(0);
  const [slots,setSlots]=useState([]);
  const [selected,setSelected]=useState([]);
  const [revealed,setRevealed]=useState([]);
  const [orients,setOrients]=useState([]);
  const TOTAL=22; const PICK=3;
  const labels=['洗牌中','星辰转动','能量汇聚','命运交织','星空低语','轨迹交错','灵光闪烁','天机显现'];

  useEffect(()=>{
    setSlots(Array.from({length:TOTAL},(_,i)=>({id:i,x:8+Math.random()*84,y:15+Math.random()*70,rot:(Math.random()-0.5)*20})));
  },[]);

  useEffect(()=>{
    if(phase!=='shuffle')return;
    const t=setInterval(()=>{
      setCount(c=>{
        if(c>=8){clearInterval(t);setPhase('choosing');return c;}
        setSlots(prev=>prev.map(s=>({...s,x:8+Math.random()*84,y:15+Math.random()*70,rot:(Math.random()-0.5)*20})));
        return c+1;
      });
    },600);
    return ()=>clearInterval(t);
  },[phase]);

  const handleSelect=(idx)=>{
    if(phase!=='choosing'||selected.includes(idx)||selected.length>=PICK)return;
    const ns=[...selected,idx];
    setSelected(ns);
    if(ns.length===PICK){
      setPhase('reveal');
      const cards=ns.map((id,i)=>({id,cardIndex:id%22}));
      setRevealed(cards);
      const o=cards.map(()=>Math.random()>0.25?'正位':'逆位');
      setOrients(o);
      setTimeout(()=>{
        setPhase('done');
        onCardsDrawn(cards,o);
      },2000);
    }
  };

  return (
    <div style={{width:'100%',maxWidth:900,margin:'0 auto',padding:'20px 16px',animation:'fadeIn 0.8s ease-out'}}>
      <div style={{textAlign:'center',marginBottom:24}}>
        <div style={{fontSize:14,letterSpacing:6,color:'#b8a080',marginBottom:8}}>✦ 第 三 步 ✦</div>
        <h2 style={{fontSize:28,fontWeight:300,color:'#e8dcca',letterSpacing:3}}>洗牌 · 抽牌</h2>
        <p style={{color:'#8a7a6a',marginTop:10,fontSize:14}}>
          {phase==='shuffle'&&'星辰之力正在洗牌...'}
          {phase==='choosing'&&'请从散落的牌中直觉选择 '+PICK+' 张 — 已选 '+selected.length+'/'+PICK}
          {phase==='reveal'&&'牌面正在显现...'}
          {phase==='done'&&'✦ 你的专属星图已呈现 ✦'}
        </p>
      </div>
      {phase==='shuffle'&&<div style={{textAlign:'center',padding:'60px 0'}}>
        <div className="shuffle-spinner"/>
        <div style={{fontSize:20,color:'#b8a080',letterSpacing:4,marginTop:20}}>{labels[count]||'洗牌中'}</div>
        <div className="shuffle-progress-bar"><div className="shuffle-progress-fill" style={{width:((count/8)*100)+'%'}}/></div>
      </div>}
      {(phase==='choosing'||phase==='reveal'||phase==='done')&&<div className="card-field">
        {slots.map(slot=>{
          const ri=revealed.findIndex(rc=>rc.id===slot.id);
          const isSel=selected.includes(slot.id);
          if(isSel&&(phase==='reveal'||phase==='done')&&ri>=0){
            return <div key={slot.id} className="revealed-card-container" style={{left:(13+ri*32)+'%',top:'12%'}}>
              <TC card={getCardByIndex(revealed[ri].cardIndex)} orientation={orients[ri]} flipped={true} index={ri}/>
              <div style={{fontSize:10,color:'#8a7a6a',textAlign:'center',marginTop:4}}>第 {ri+1} 张</div>
            </div>;
          }
          if((phase==='reveal'||phase==='done')&&!isSel)return null;
          return <div key={slot.id} className={'card-back-mini'+(isSel?' selected':'')}
            style={{left:slot.x+'%',top:slot.y+'%',transform:'translate(-50%,-50%) rotate('+slot.rot+'deg)'}}
            onClick={()=>handleSelect(slot.id)}><span>{isSel?'✦':'?'}</span></div>;
        })}
      </div>}
    </div>
  );
}

function TC({card,orientation,flipped,index}){
  const [fs,setFs]=useState(false);
  const SC={'风':'#a8c0d0','火':'#d07040','水':'#4080b0','土':'#8a7050'};
  const sc=SC[card.element]||'#6a4a8a';
  useEffect(()=>{if(flipped){const t=setTimeout(()=>setFs(true),index*400);return ()=>clearTimeout(t);}},[flipped,index]);
  return <div className="tarot-card-small" style={{perspective:'1200px'}}><div className={'tarot-card-inner'+(fs?' flipped':'')}>
    <div className="card-back-small"><div className="card-back-border"/><div className="card-back-circle"><span style={{fontSize:18,color:'rgba(212,175,55,0.3)'}}>✦</span></div></div>
    <div className="card-face-small" style={{borderColor:sc+'44'}}>
      <div className="card-face-glow" style={{background:'radial-gradient(ellipse,'+sc+'22,transparent)'}}/>
      <div style={{fontSize:8,color:sc,letterSpacing:2,opacity:0.6}}>大阿卡纳</div>
      <div style={{fontSize:13,fontWeight:600,color:'#e8dcca',letterSpacing:1}}>{card.name}</div>
      <div style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center'}}>
        <div className="card-symbol" style={{borderColor:sc+'33',background:'radial-gradient(circle,'+sc+'22,transparent)'}}>
          <span style={{color:sc,fontSize:14}}>{card.element==='风'?'♄':card.element==='火'?'♂':card.element==='水'?'♀':'♃'}</span>
        </div>
      </div>
      <div style={{fontSize:8,color:'#b8a080',lineHeight:1.4,opacity:0.8,textAlign:'center',padding:'0 4px'}}>{card.meaning}</div>
      <div style={{fontSize:8,borderTop:'1px solid rgba(180,160,140,0.1)',paddingTop:2,color:orientation==='逆位'?'#c07070':'#8ac0a0'}}>{orientation==='逆位'?'▽ 逆位':'△ 正位'}</div>
    </div>
  </div></div>;
}
