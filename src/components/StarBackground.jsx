import React, { useRef, useEffect } from 'react';

export default function StarBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let stars = [];
    let shootingStars = [];
    let mouse = { x: 0, y: 0 };
    let raf;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const w = canvas.width, h = canvas.height;
      // 5层星星：距离越远越暗、越小、视差越小
      stars = [];
      const layerConfigs = [
        { count: 80, rMin: 0.3, rMax: 0.8, alphaBase: 0.3, alphaRange: 0.2, parallax: 0.008, colors: ['rgba(200,200,255,','rgba(180,190,240,'] },
        { count: 60, rMin: 0.5, rMax: 1.0, alphaBase: 0.4, alphaRange: 0.25, parallax: 0.015, colors: ['rgba(220,210,255,','rgba(200,200,250,'] },
        { count: 50, rMin: 0.7, rMax: 1.3, alphaBase: 0.5, alphaRange: 0.3, parallax: 0.025, colors: ['rgba(255,240,220,','rgba(240,220,255,'] },
        { count: 30, rMin: 1.0, rMax: 1.8, alphaBase: 0.5, alphaRange: 0.35, parallax: 0.04, colors: ['rgba(255,240,200,','rgba(255,220,230,'] },
        { count: 15, rMin: 1.5, rMax: 2.5, alphaBase: 0.6, alphaRange: 0.4, parallax: 0.06, colors: ['rgba(255,255,255,','rgba(255,245,210,'] },
      ];
      layerConfigs.forEach((lc, li) => {
        for (let i = 0; i < lc.count; i++) {
          stars.push({
            x: Math.random() * w, y: Math.random() * h,
            r: lc.rMin + Math.random() * (lc.rMax - lc.rMin),
            ba: lc.alphaBase + Math.random() * lc.alphaRange,
            sp: 0.008 + Math.random() * 0.02,
            ph: Math.random() * Math.PI * 2,
            l: li,
            parallax: lc.parallax,
            color: lc.colors[Math.floor(Math.random() * lc.colors.length)],
            twinkle: Math.random() > 0.6,
          });
        }
      });
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
      mouse.x = ((e.clientX / window.innerWidth) - 0.5) * 2;
      mouse.y = ((e.clientY / window.innerHeight) - 0.5) * 2;
    });

    // 流星
    function spawnShootingStar() {
      if (shootingStars.length < 3) {
        shootingStars.push({
          x: Math.random() * canvas.width * 0.8,
          y: Math.random() * canvas.height * 0.3,
          len: 60 + Math.random() * 80,
          speed: 6 + Math.random() * 8,
          angle: Math.PI / 4 + Math.random() * Math.PI / 6,
          alpha: 0.6 + Math.random() * 0.4,
          life: 1,
        });
      }
    }

    let nt = 0;
    let shootingStarTimer = 0;

    function animate() {
      if (!ctx || !canvas) return;
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // 深空背景 - 多层渐变
      const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.4, 0, w * 0.5, h * 0.4, w * 0.8);
      bgGrad.addColorStop(0, '#121022');
      bgGrad.addColorStop(0.35, '#0e0d1c');
      bgGrad.addColorStop(0.65, '#0a0a16');
      bgGrad.addColorStop(1, '#05040a');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // 星云 - 5层
      nt += 0.002;
      const nebulaColors = [
        { r: 90, g: 50, b: 140, a1: 0.10, a2: 0.04, size: 0.35 },
        { r: 60, g: 30, b: 100, a1: 0.08, a2: 0.03, size: 0.25 },
        { r: 120, g: 70, b: 90, a1: 0.07, a2: 0.03, size: 0.2 },
        { r: 150, g: 110, b: 70, a1: 0.06, a2: 0.02, size: 0.18 },
        { r: 80, g: 60, b: 130, a1: 0.09, a2: 0.03, size: 0.28 },
      ];
      nebulaColors.forEach((nc, n) => {
        const nx = w * (0.1 + 0.8 * (n / nebulaColors.length) + Math.sin(nt * 0.6 + n * 2.1) * 0.1);
        const ny = h * (0.15 + 0.7 * (n / nebulaColors.length) + Math.cos(nt * 0.5 + n * 1.8) * 0.08);
        const nr = w * nc.size * (0.85 + Math.sin(nt * 0.4 + n) * 0.15);
        const ng = ctx.createRadialGradient(nx, ny, 0, nx, ny, nr);
        ng.addColorStop(0, 'rgba(' + nc.r + ',' + nc.g + ',' + nc.b + ',' + nc.a1 + ')');
        ng.addColorStop(0.5, 'rgba(' + nc.r + ',' + nc.g + ',' + nc.b + ',' + nc.a2 + ')');
        ng.addColorStop(1, 'rgba(' + nc.r + ',' + nc.g + ',' + nc.b + ',0)');
        ctx.fillStyle = ng;
        ctx.fillRect(0, 0, w, h);
      });

      // 中心光晕
      const haloGrad = ctx.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, w * 0.1);
      haloGrad.addColorStop(0, 'rgba(212,175,55,0.02)');
      haloGrad.addColorStop(1, 'rgba(212,175,55,0)');
      ctx.fillStyle = haloGrad;
      ctx.fillRect(0, 0, w, h);

      // 画星星
      stars.forEach((s) => {
        const t = Date.now() * s.sp * 0.001;
        const twinkleFactor = s.twinkle ? Math.sin(t * 2 + s.ph) * 0.5 + 0.5 : 1;
        const alpha = s.ba + Math.sin(t + s.ph) * s.ba * 0.3 * twinkleFactor;
        const clampedAlpha = Math.max(0.05, Math.min(1, alpha));

        // 视差
        const px = mouse.x * s.parallax * 30;
        const py = mouse.y * s.parallax * 30;
        const sx = s.x + px;
        const sy = s.y + py;

        // 光晕（大星星）
        if (s.r > 1.5) {
          const glowR = s.r * (3 + Math.sin(t * 0.5 + s.ph) * 0.5);
          const gl = ctx.createRadialGradient(sx, sy, 0, sx, sy, glowR);
          gl.addColorStop(0, s.color + (clampedAlpha * 0.2) + ')');
          gl.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = gl;
          ctx.beginPath();
          ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
          ctx.fill();
        }

        // 星星主体
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color + clampedAlpha + ')';
        ctx.fill();

        // 十字光芒（大星星）
        if (s.r > 1.8) {
          ctx.strokeStyle = s.color + (clampedAlpha * 0.15) + ')';
          ctx.lineWidth = 0.5 + (s.r - 1.8) * 0.3;
          const beamLen = s.r * (2.5 + Math.sin(t * 0.3) * 0.5);
          ctx.beginPath();
          ctx.moveTo(sx - beamLen, sy);
          ctx.lineTo(sx + beamLen, sy);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(sx, sy - beamLen);
          ctx.lineTo(sx, sy + beamLen);
          ctx.stroke();
        }
      });

      // 流星
      shootingStarTimer++;
      if (shootingStarTimer > 120 + Math.random() * 200) {
        spawnShootingStar();
        shootingStarTimer = 0;
      }

      shootingStars = shootingStars.filter(ss => {
        ss.x += Math.cos(ss.angle) * ss.speed;
        ss.y += Math.sin(ss.angle) * ss.speed;
        ss.life -= 0.008;

        ctx.save();
        ctx.globalAlpha = Math.max(0, ss.life);
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(ss.x - Math.cos(ss.angle) * ss.len, ss.y - Math.sin(ss.angle) * ss.len);
        ctx.strokeStyle = 'rgba(255,245,230,' + ss.life + ')';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // 流星头部光晕
        const sg = ctx.createRadialGradient(ss.x, ss.y, 0, ss.x, ss.y, 4);
        sg.addColorStop(0, 'rgba(255,255,255,' + (ss.life * 0.6) + ')');
        sg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(ss.x, ss.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        return ss.life > 0 && ss.x < canvas.width + 100 && ss.y < canvas.height + 100;
      });

      raf = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', () => {});
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return React.createElement('canvas', {
    ref: canvasRef,
    style: {
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      zIndex: 0, pointerEvents: 'none',
    },
  });
}