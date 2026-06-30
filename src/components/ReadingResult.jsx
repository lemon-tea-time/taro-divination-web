import React, { useEffect, useState } from 'react';
import TarotCard from './TarotCard.jsx';

export default function ReadingResult({ reading, userInfo, onRestart }) {
  const [vis, setVis] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => { const t = setTimeout(() => setVis(true), 200); return () => clearTimeout(t); }, []);

  // 兼容新老两种 reading 结构
  const cr = reading.cardReadings || [];
  const summary = reading.summary || '';
  const advice = reading.advice || [];
  const eh = reading.elementHarmony || { harmony: '平衡', dominant: '火' };
  const sd = reading._surfaceVsDeep || [];
  const fusion = reading._fusionReading || [];
  const tg = reading._timeGuidance || {};
  const ea = reading._energyAnalysis || {};

  if (!reading) return null;

  // 分离温馨提示
  const disclaimers = advice.filter(a => a && a.includes('温 馨 提 示'));
  const mainAdvice = advice.filter(a => a && !a.includes('温 馨 提 示'));

  return (
    <div style={{
      width: '100%', maxWidth: 900, margin: '0 auto',
      padding: '40px 24px 60px',
      opacity: vis ? 1 : 0, transform: vis ? 'translateY(0)' : 'translateY(30px)',
      transition: 'all 0.8s ease',
    }}>
      {/* 顶部 */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ fontSize: 12, letterSpacing: 6, color: '#b8a080', marginBottom: 8 }}>✦ 星 图 解 读 ✦</div>
        <h2 style={{
          fontSize: 26, fontWeight: 300,
          background: 'linear-gradient(135deg, #e8dcca, #d4af37)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          letterSpacing: 3,
        }}>
          {userInfo.direction} · 专属解读
        </h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 12, flexWrap: 'wrap' }}>
          <Badge label={userInfo.zodiac} c='#b8a080' />
          <Badge label={userInfo.mbti} c='#a080c0' />
          <Badge label={'五行·' + userInfo.wuxing} c='#c0a050' />
          <Badge label={'能量·' + eh.harmony} c='#8ac0a0' />
        </div>
        {(ea.interpretation) && (
          <div style={{ fontSize: 12, color: '#8a7a6a', marginTop: 10, lineHeight: 1.6, maxWidth: 600, margin: '10px auto 0' }}>
            {ea.interpretation}
          </div>
        )}
      </div>

      {/* 三张卡牌展示 */}
      <div style={{
        display: 'flex', justifyContent: 'center', gap: 20, flexWrap: 'wrap', marginBottom: 32,
      }}>
        {cr.map((r, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <TarotCard card={r.card} orientation={r.orient} flipped={true} index={i} style={{ transform: 'translateY(' + ((i - 1) * -6) + 'px)' }} />
            <div style={{ fontSize: 11, color: '#8a7a6a', letterSpacing: 1 }}>第 {i + 1} 张</div>
          </div>
        ))}
      </div>

      {/* 1. 星图总览 */}
      <SectionBox title='✦ 星图总览'>
        <p style={{ lineHeight: 2, fontSize: 14, color: '#c8b8a8', whiteSpace: 'pre-line' }}>{summary}</p>
      </SectionBox>

      {/* 2. 表面困境与隐藏的内心诉求 */}
      {sd.length > 0 && (
        <SectionBox title='✦ 表面之上的困惑 · 内心深处的呼唤'>
          {sd.map((item, i) => (
            <div key={i} style={{
              marginBottom: i < sd.length - 1 ? 20 : 0,
              padding: '16px 18px',
              background: 'linear-gradient(135deg, rgba(180,160,140,0.03), rgba(212,175,55,0.02))',
              borderRadius: 10,
              border: '1px solid rgba(180,160,140,0.06)',
            }}>
              <div style={{ fontSize: 12, color: '#d4af37', letterSpacing: 1, marginBottom: 6 }}>
                {item.card} · {item.orient}
              </div>
              <p style={{ fontSize: 13.5, color: '#c8b8a8', lineHeight: 1.8, marginBottom: 8 }}>
                <span style={{ color: '#b8a080', fontWeight: 500 }}>表面看起来：</span>{item.surface}
              </p>
              <p style={{ fontSize: 13.5, color: '#d8c8b8', lineHeight: 1.8, marginBottom: 6 }}>
                <span style={{ color: '#e0c888', fontWeight: 500 }}>而你的内心真正渴望的是：</span>{item.deep}
              </p>
              {item.mbtiReflection && (
                <p style={{ fontSize: 12.5, color: '#a09080', lineHeight: 1.6, fontStyle: 'italic' }}>
                  {item.mbtiReflection}
                </p>
              )}
            </div>
          ))}
        </SectionBox>
      )}

      {/* 3. 深度融合解读 */}
      {fusion.length > 0 && (
        <SectionBox title='✦ 星座 · 人格 · 五行 深度融合'>
          {fusion.map((sec, i) => (
            <div key={i} style={{ marginBottom: i < fusion.length - 1 ? 16 : 0 }}>
              <div style={{
                fontSize: 13, color: '#d4af37', letterSpacing: 1, marginBottom: 6,
                paddingBottom: 4, borderBottom: '1px solid rgba(212,175,55,0.06)',
              }}>
                {sec.title}
              </div>
              <p style={{ fontSize: 13.5, color: '#c8b8a8', lineHeight: 1.8 }}>{sec.content}</p>
            </div>
          ))}
        </SectionBox>
      )}

      {/* 4. 时间能量周期指引 */}
      {renderTimeGuidance(tg)}

      {/* 5. 可落地的行动建议 */}
      {mainAdvice.length > 0 && (
        <SectionBox title='✦ 可落地的行动建议'>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {mainAdvice.map((a, i) => (
              <div key={i} style={{
                padding: '10px 14px',
                background: 'rgba(212,175,55,0.03)',
                borderRadius: 6,
                borderLeft: '2px solid rgba(212,175,55,0.15)',
                fontSize: 13, color: '#c8b8a8', lineHeight: 1.7, whiteSpace: 'pre-line',
              }}>
                {a}
              </div>
            ))}
          </div>
        </SectionBox>
      )}

      {/* 6. 温馨提示 */}
      {disclaimers.length > 0 && (
        <div style={{
          marginTop: 32, marginBottom: 28, padding: '20px 22px',
          borderRadius: 10,
          background: 'linear-gradient(135deg, rgba(200,160,120,0.04), rgba(180,140,100,0.02))',
          border: '1px solid rgba(180,160,140,0.1)',
        }}>
          {disclaimers.map((d, i) => (
            <p key={i} style={{
              fontSize: 12.5, color: '#9a8a7a', lineHeight: 1.9, whiteSpace: 'pre-line', textAlign: 'center',
            }}>
              {d}
            </p>
          ))}
        </div>
      )}

      {/* 重新占卜 */}
      <div style={{ textAlign: 'center', marginTop: 24 }}>
        <button onClick={onRestart} style={{
          padding: '12px 44px', borderRadius: 8,
          border: '1px solid rgba(212,175,55,0.25)',
          background: 'linear-gradient(135deg, rgba(212,175,55,0.08), rgba(180,140,100,0.04))',
          color: '#d4af37', fontSize: 14, fontFamily: 'inherit', letterSpacing: 2, cursor: 'pointer',
          transition: 'all 0.3s ease',
        }}>✦ 重新占卜 ✦</button>
        <div style={{ fontSize: 11, color: '#5a4a3a', marginTop: 10 }}>
          每一次抽牌都是当下能量的映照
        </div>
      </div>
    </div>
  );
}

function renderTimeGuidance(tg) {
  if (!tg.sevenDays && !tg.oneMonth && !tg.oneYear) return null;
  const periods = [
    { label: '· 7日能量指引', key: 'sevenDays', icon: '☽' },
    { label: '· 月度能量展望', key: 'oneMonth', icon: '◎' },
    { label: '· 年度能量启示', key: 'oneYear', icon: '✦' },
  ];

  return (
    <div style={{
      marginBottom: 24, padding: '20px 22px', borderRadius: 12,
      background: 'linear-gradient(135deg, rgba(40,30,60,0.3), rgba(30,25,50,0.2))',
      border: '1px solid rgba(180,160,140,0.08)',
    }}>
      <div style={{
        fontSize: 14, color: '#d4af37', letterSpacing: 2, marginBottom: 14,
        paddingBottom: 8, borderBottom: '1px solid rgba(180,160,140,0.08)',
      }}>
        ✦ 时间能量周期指引
      </div>
      {periods.map((p, i) => (
        tg[p.key] ? (
          <div key={i} style={{
            display: 'flex', gap: 10, marginBottom: i < periods.length - 1 ? 12 : 0,
            padding: '8px 0', borderBottom: i < periods.length - 1 ? '1px solid rgba(180,160,140,0.04)' : 'none',
          }}>
            <span style={{ fontSize: 16, color: '#b8a080', minWidth: 90, flexShrink: 0, letterSpacing: 1 }}>
              {p.icon} {p.label}
            </span>
            <p style={{ fontSize: 13, color: '#c0b0a0', lineHeight: 1.7 }}>{tg[p.key]}</p>
          </div>
        ) : null
      ))}
    </div>
  );
}

function SectionBox({ title, children }) {
  return (
    <div style={{
      marginBottom: 24, padding: '22px 22px', borderRadius: 12,
      background: 'rgba(255,255,255,0.02)',
      border: '1px solid rgba(180,160,140,0.07)',
    }}>
      <div style={{
        fontSize: 14, color: '#d4af37', letterSpacing: 2, marginBottom: 12,
        paddingBottom: 8, borderBottom: '1px solid rgba(180,160,140,0.07)',
      }}>
        {title}
      </div>
      {children}
    </div>
  );
}

function Badge({ label, c }) {
  return (
    <span style={{
      fontSize: 10, padding: '3px 10px', borderRadius: 20,
      border: '1px solid ' + c + '33', color: c, letterSpacing: 1,
    }}>
      {label}
    </span>
  );
}
