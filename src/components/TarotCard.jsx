import React, { useState, useEffect } from 'react';
import { CARD_STYLES, ELEMENT_GLYPHS } from '../data/cardArt.js';

export default function TarotCard({ card, orientation, flipped, index, style, small }) {
  const [fs, setFs] = useState(false);
  const cs = CARD_STYLES[card.id];
  const w = small ? 140 : 200;
  const h = small ? 210 : 300;
  const isMajor = card.id >= 0 && card.id <= 21;
  useEffect(() => {
    if (flipped) { const t = setTimeout(() => setFs(true), index * 400); return () => clearTimeout(t); }
  }, [flipped, index]);
  return React.createElement('div', {
    style: { perspective: '1200px', width: w, height: h, cursor: 'pointer', ...style }
  }, React.createElement('div', {
    style: {
      position: 'relative', width: '100%', height: '100%',
      transition: 'transform 0.8s cubic-bezier(0.4,0.2,0.2,1)',
      transformStyle: 'preserve-3d',
      transform: fs ? 'rotateY(180deg)' : 'rotateY(0deg)'
    }
  }, React.createElement(CardBack, null),
    React.createElement('div', {
      style: {
        position: 'absolute', inset: 0, borderRadius: 12,
        backfaceVisibility: 'hidden', transform: 'rotateY(180deg)',
        overflow: 'hidden'
      }
    }, isMajor && cs
      ? React.createElement(MajorCardFace, { card, orientation, cs, small })
      : React.createElement(MinorCardFace, { card, orientation, small })
    )
  ));
}

function CardBack() {
  const styles = {
    container: {
      position: 'absolute', inset: 0, borderRadius: 12,
      backfaceVisibility: 'hidden',
      background: 'linear-gradient(145deg, #1a1030, #2a1a40, #1a1030)',
      border: '1.5px solid rgba(212,175,55,0.25)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
    },
    innerBorder: {
      position: 'absolute', inset: 8, borderRadius: 8,
      border: '1px solid rgba(212,175,55,0.12)',
      background: 'linear-gradient(135deg, rgba(212,175,55,0.03), transparent, rgba(212,175,55,0.03))',
    },
    circle: {
      width: 56, height: 56, borderRadius: '50%',
      border: '1.5px solid rgba(212,175,55,0.2)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'radial-gradient(circle, rgba(212,175,55,0.06), transparent)',
    },
    bottomText: { position: 'absolute', bottom: 14, right: 16, fontSize: 9, color: 'rgba(212,175,55,0.1)', letterSpacing: 2 },
    topText: { position: 'absolute', top: 14, left: 16, fontSize: 9, color: 'rgba(212,175,55,0.1)', letterSpacing: 2 },
  };
  return React.createElement('div', { style: styles.container },
    React.createElement('div', { style: styles.innerBorder }),
    React.createElement('div', { style: styles.circle },
      React.createElement('span', { style: { fontSize: 26, color: 'rgba(212,175,55,0.35)' } }, '\u2605')
    ),
    React.createElement('span', { style: styles.bottomText }, 'STAR'),
    React.createElement('span', { style: styles.topText }, 'TAROT')
  );
}

function MajorCardFace({ card, orientation, cs, small }) {
  const sc = cs.color; const bg1 = cs.bg[0]; const bg2 = cs.bg[1]; const bg3 = cs.bg[2];
  const isUpright = orientation === '正位';
  const s = small ? 's' : 'l';
  return React.createElement('div', {
    style: {
      width: '100%', height: '100%',
      background: 'linear-gradient(160deg, ' + bg1 + ', ' + bg2 + ', ' + bg3 + ')',
      border: '2px solid rgba(212,175,55,0.35)', borderRadius: 12,
      padding: small ? 6 : 10, display: 'flex', flexDirection: 'column',
      position: 'relative', overflow: 'hidden',
    }
  },
    React.createElement('div', { style: {
      position: 'absolute', inset: 3, borderRadius: 9,
      border: '1px solid rgba(212,175,55,0.15)', pointerEvents: 'none',
    }}),
    React.createElement('div', { style: {
      position: 'absolute', top: -20, left: '50%', transform: 'translateX(-50%)',
      width: '120%', height: 60,
      background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.12), transparent)',
    }}),
    React.createElement('div', { style: {
      position: 'absolute', bottom: -15, right: -15, width: 80, height: 80,
      background: 'radial-gradient(circle, rgba(212,175,55,0.06), transparent)', borderRadius: '50%',
    }}),
    React.createElement('div', { style: {
      position: 'absolute', top: small ? 8 : 12, right: small ? 8 : 12,
      fontSize: small ? 8 : 10, color: 'rgba(212,175,55,0.5)', letterSpacing: 1,
    }}, (card.id <= 9 ? '0' : '') + card.id),
    React.createElement('div', { style: { textAlign: 'center', paddingTop: small ? 8 : 14, position: 'relative', zIndex: 1 }},
      React.createElement('div', { style: { fontSize: small ? 7 : 9, color: sc, letterSpacing: 2, opacity: 0.6, marginBottom: 2 }}, '\u5927\u963F\u5361\u7EB3'),
      React.createElement('div', { style: { fontSize: small ? 12 : 18, fontWeight: 700, color: '#f0e8d8', letterSpacing: 1, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}, card.name),
      React.createElement('div', { style: { fontSize: small ? 6 : 8, color: sc, marginTop: 1, fontStyle: 'italic', opacity: 0.5 }}, card.nameEn || ''),
    ),
    React.createElement('div', { style: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }},
      React.createElement('div', { style: {
        width: small ? 50 : 72, height: small ? 50 : 72, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212,175,55,0.08), transparent)',
        border: '1px solid rgba(212,175,55,0.15)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }},
        React.createElement('div', { style: {
          width: small ? 36 : 52, height: small ? 36 : 52, borderRadius: '50%',
          background: 'radial-gradient(circle, ' + sc + '15, transparent)',
          border: '1px solid ' + sc + '22',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }},
          React.createElement('span', { style: { fontSize: small ? 22 : 34, color: sc, opacity: 0.85 }}, cs.sym)
        )
      ),
      React.createElement('div', { style: {
        position: 'absolute', bottom: 2, right: small ? 4 : 8,
        fontSize: small ? 8 : 11, color: 'rgba(212,175,55,0.2)',
      }}, ELEMENT_GLYPHS[card.element] || '')
    ),
    React.createElement('div', { style: { textAlign: 'center', padding: small ? '4px 0' : '6px 0', position: 'relative', zIndex: 1 }},
      React.createElement('div', { style: { fontSize: small ? 8 : 10, color: sc, lineHeight: 1.4, opacity: 0.75 }}, cs.kw)
    ),
    React.createElement('div', { style: { textAlign: 'center', paddingTop: small ? 2 : 4, borderTop: '1px solid rgba(212,175,55,0.1)' }},
      React.createElement('span', { style: { fontSize: small ? 8 : 10, color: isUpright ? '#8ac0a0' : '#c07070', letterSpacing: 2 }},
        isUpright ? '\u25B3 \u6B63\u4F4D' : '\u25BD \u9006\u4F4D'
      )
    )
  );
}

function MinorCardFace({ card, orientation, small }) {
  const SC = { '风': '#a8c0d0', '火': '#d07040', '水': '#4080b0', '土': '#8a7050' };
  const sc = SC[card.element] || '#6a4a8a';
  const isUpright = orientation === '正位';
  return React.createElement('div', {
    style: {
      width: '100%', height: '100%',
      background: 'linear-gradient(160deg, #1a1520, #252030, #1a1520)',
      border: '1px solid ' + sc + '44', borderRadius: 12,
      padding: small ? 8 : 12, display: 'flex', flexDirection: 'column',
      position: 'relative', overflow: 'hidden',
    }
  },
    React.createElement('div', { style: {
      position: 'absolute', top: -20, left: '50%', transform: 'translateX(-50%)',
      width: '80%', height: 50,
      background: 'radial-gradient(ellipse, ' + sc + '18, transparent)',
    }}),
    React.createElement('div', { style: { textAlign: 'center', paddingTop: small ? 4 : 8, position: 'relative', zIndex: 1 }},
      React.createElement('div', { style: { fontSize: small ? 7 : 9, color: sc, letterSpacing: 2, opacity: 0.5, marginBottom: 2 }}, '\u5C0F\u963F\u5361\u7EB3'),
      React.createElement('div', { style: { fontSize: small ? 11 : 16, fontWeight: 600, color: '#e8dcca', letterSpacing: 1 }}, card.name)
    ),
    React.createElement('div', { style: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }},
      React.createElement('div', { style: {
        width: small ? 42 : 60, height: small ? 42 : 60, borderRadius: '50%',
        background: 'radial-gradient(circle, ' + sc + '15, transparent)',
        border: '1px solid ' + sc + '22',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }},
        React.createElement('span', { style: { fontSize: small ? 18 : 26, color: sc, opacity: 0.7 }}, ELEMENT_GLYPHS[card.element] || '\u25CB')
      )
    ),
    React.createElement('div', { style: { textAlign: 'center', padding: '4px 0', position: 'relative', zIndex: 1 }},
      React.createElement('div', { style: { fontSize: small ? 8 : 10, color: '#b8a080', lineHeight: 1.4, opacity: 0.7 }}, card.meaning)
    ),
    React.createElement('div', { style: { textAlign: 'center', paddingTop: 2, borderTop: '1px solid rgba(180,160,140,0.08)' }},
      React.createElement('span', { style: { fontSize: small ? 8 : 10, color: isUpright ? '#8ac0a0' : '#c07070', letterSpacing: 2 }},
        isUpright ? '\u25B3 \u6B63\u4F4D' : '\u25BD \u9006\u4F4D'
      )
    )
  );
}