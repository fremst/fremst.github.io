// Candidate B3 (User Feedback Pass): Acoustic Red/Blue Interactive Physics SVG Plates.
// Upgrades applied from direct author review:
//   - Unified Acoustic Red (#c0392b) + Acoustic Blue (#1d5fa7) + Navy-Slate (#18252f) palette
//   - Inline SVG pause/play icon controller (preserves crisp ❚❚ separated parallel bars)
//   - Card 1: Filled Target/Defect silhouette -> faithful JSV 647 Fig. 3/4c comb-tooth bilayer
//             metagrating -> beam-bounded L1-L2 +/-1 coupling -> canceled interior + sharp edge peaks
//   - Card 2: Calm 8.4 s cycle (>2x slower) with dual staggered pulses & persistent corridors
//   - Card 3: "Flat planar lens" (no "23-cell" or "hyperbolic"), clean w/ lens (~6x) vs w/o lens (1x)
//   - Card 4: No ±A_0; tip-only localized high-wavenumber flexural vibration inside Capsule ABH inset

(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const PAL = {
    paper: '#fcfcfa',
    panelBg: '#f4f7fa',
    protectedBg: '#f2f6fa',
    ink: '#18252f',
    red: '#c0392b',
    blue: '#1d5fa7',
    blueSoft: '#2d76c4',
    muted: '#485762',
    hairline: '#d4dde3',
    guide: '#c8d4de',
    barrierFill: '#e1e7ec',
    barrierEdge: '#2b3d4c',
    barrierHatch: '#a7b6c2'
  };
  const FONT_MATH = "Georgia, 'Times New Roman', serif";
  const FONT_SANS = "Arial, 'Segoe UI', system-ui, sans-serif";

  function el(tag, attrs = {}, text = null) {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
    if (text !== null) node.textContent = text;
    return node;
  }

  function createSvg(containerId) {
    const host = document.getElementById(containerId);
    if (!host) return null;
    host.textContent = '';
    const svg = el('svg', {
      xmlns: NS,
      viewBox: '0 0 600 320',
      'aria-hidden': 'true'
    });
    svg.appendChild(el('rect', { x: 0, y: 0, width: 600, height: 320, fill: PAL.paper }));
    host.appendChild(svg);
    return svg;
  }

  function arrowHead(x, y, dir = 1, color = PAL.muted, halfH = 4.2, len = 7.2) {
    const pts = `${x.toFixed(1)},${y.toFixed(1)} ${(x - dir * len).toFixed(1)},${(y - halfH).toFixed(1)} ${(x - dir * len).toFixed(1)},${(y + halfH).toFixed(1)}`;
    return el('polygon', { points: pts, fill: color });
  }

  function orientedArrow(x, y, angleRad, color, halfH = 3.5, len = 6.6) {
    const ca = Math.cos(angleRad);
    const sa = Math.sin(angleRad);
    const bx = x - len * ca;
    const by = y - len * sa;
    const lx = bx - halfH * sa;
    const ly = by + halfH * ca;
    const rx = bx + halfH * sa;
    const ry = by - halfH * ca;
    return el('polygon', {
      points: `${x.toFixed(1)},${y.toFixed(1)} ${lx.toFixed(1)},${ly.toFixed(1)} ${rx.toFixed(1)},${ry.toFixed(1)}`,
      fill: color
    });
  }

  function addText(parent, x, y, text, opts = {}) {
    const attrs = {
      x,
      y,
      'font-family': opts.math ? FONT_MATH : FONT_SANS,
      'font-size': Math.max(13, opts.size || 13.5),
      'font-style': opts.italic ? 'italic' : 'normal',
      'font-weight': opts.weight || '600',
      fill: opts.color || PAL.ink,
      'text-anchor': opts.anchor || 'middle'
    };
    const node = el('text', attrs, text);
    parent.appendChild(node);
    return node;
  }

  // =========================================================================
  // 1. WAVE-BASED ANALOG COMPUTING (Edge Imaging via Comb-Tooth Bilayer)
  //    - Target / defect block casts a uniformly filled flat-top acoustic beam
  //    - Faithful JSV 647 Fig. 3/4c comb-tooth unit cells (Cell 1 short teeth,
  //      Cell 2 deep interdigitated teeth) in L1 & L2
  //    - Interlayer +/-1 coupling strictly bounded inside illuminated [yTop, yBot]
  //    - Uniform interior cancels -> 0; sharp opposite-polarity boundary beams
  //      (+ red top boundary, - blue bottom boundary) lock onto target edges
  // =========================================================================
  function buildComputing() {
    const svg = createSvg('computing');
    if (!svg) return () => {};

    const yTop = 112;
    const yBot = 212;
    const sEdge = 7.0;
    const sech2 = u => {
      const c = Math.cosh(u);
      return 1 / (c * c);
    };
    const envIn = y => 0.5 * (Math.tanh((y - yTop) / sEdge) - Math.tanh((y - yBot) / sEdge));
    const envOut = y => sech2((y - yTop) / sEdge) - sech2((y - yBot) / sEdge);

    // Subtle horizontal boundary alignment guides connecting target edges -> derivative peaks -> edge image strip
    svg.appendChild(el('line', {
      x1: 64, y1: yTop, x2: 574, y2: yTop,
      stroke: PAL.red, 'stroke-width': 1.1, 'stroke-dasharray': '4 4', opacity: 0.46
    }));
    svg.appendChild(el('line', {
      x1: 64, y1: yBot, x2: 574, y2: yBot,
      stroke: PAL.blue, 'stroke-width': 1.1, 'stroke-dasharray': '4 4', opacity: 0.46
    }));

    // Wide unmistakable filled Target / defect block silhouette on far left (x=14..64, width=50 px, y=yTop..yBot)
    svg.appendChild(el('rect', {
      x: 14, y: yTop, width: 50, height: yBot - yTop, rx: 4,
      fill: '#1e2f3d'
    }));
    // Highlighted top (red) & bottom (blue) object boundaries
    svg.appendChild(el('rect', { x: 14, y: yTop - 1.5, width: 50, height: 3.6, rx: 1.5, fill: PAL.red }));
    svg.appendChild(el('rect', { x: 14, y: yBot - 2.1, width: 50, height: 3.6, rx: 1.5, fill: PAL.blue }));
    // Crisp white label directly inside the filled block
    addText(svg, 39, 157, 'Target', { size: 13, weight: '700', color: '#ffffff' });
    addText(svg, 39, 174, 'defect', { size: 13, weight: '600', color: '#d7e3ee' });

    // Input flat-top step profile p_in(x) (x baseline = 74, extent +22 px)
    svg.appendChild(el('line', { x1: 74, y1: 66, x2: 74, y2: 260, stroke: PAL.hairline, 'stroke-width': 1.2 }));
    let dInFill = 'M 74 68 ';
    let dInLine = '';
    for (let y = 68; y <= 258; y += 2) {
      const px = 74 + 22 * envIn(y);
      dInFill += `L ${px.toFixed(1)} ${y} `;
      dInLine += (y === 68 ? 'M ' : 'L ') + `${px.toFixed(1)} ${y} `;
    }
    dInFill += 'L 74 258 Z';
    svg.appendChild(el('path', { d: dInFill, fill: PAL.blue, opacity: 0.14 }));
    svg.appendChild(el('path', { d: dInLine, fill: 'none', stroke: PAL.blue, 'stroke-width': 2.2 }));

    // Wide, uniformly filled flat-top acoustic beam (x=104..238, strictly within [yTop, yBot])
    const xInL = 104;
    const xInR = 238;
    svg.appendChild(el('rect', {
      x: xInL, y: yTop, width: xInR - xInL, height: yBot - yTop,
      fill: PAL.blue, opacity: 0.06
    }));
    const inFieldGroup = el('g');
    svg.appendChild(inFieldGroup);

    const lamIn = 29;
    const nInCrests = 7;
    const inCrests = [];
    for (let i = 0; i < nInCrests; i++) {
      const bandPos = el('rect', { x: xInL, y: yTop + 1, width: 11, height: yBot - yTop - 2, rx: 3, fill: PAL.red, opacity: 0 });
      const linePos = el('line', { x1: xInL, y1: yTop + 2, x2: xInL, y2: yBot - 2, stroke: PAL.red, 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: 0 });
      const bandNeg = el('rect', { x: xInL, y: yTop + 1, width: 11, height: yBot - yTop - 2, rx: 3, fill: PAL.blue, opacity: 0 });
      const lineNeg = el('line', { x1: xInL, y1: yTop + 2, x2: xInL, y2: yBot - 2, stroke: PAL.blue, 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: 0 });
      inFieldGroup.appendChild(bandPos);
      inFieldGroup.appendChild(linePos);
      inFieldGroup.appendChild(bandNeg);
      inFieldGroup.appendChild(lineNeg);
      inCrests.push({ bandPos, linePos, bandNeg, lineNeg, idx: i });
    }

    // Center Comb-Tooth Bilayer Metagrating (L1: 244..272, Gap: 272..316, L2: 316..344)
    const xL1 = 244;
    const xGapL = 272;
    const xGapR = 316;
    const xL2 = 316;
    const layerW = 28;
    const yGratTop = 66;
    const yGratBot = 258;

    // Interlayer cavity tint & +/-1 coupling rays STRICTLY bounded to illuminated beam [yTop, yBot]!
    svg.appendChild(el('rect', {
      x: xGapL, y: yTop, width: xGapR - xGapL, height: yBot - yTop,
      fill: '#eef4fa'
    }));

    const gapGroup = el('g');
    svg.appendChild(gapGroup);
    const gapAngle = Math.atan2(24, (xGapR - xGapL) - 8);
    // Two crossed +/-1 pairs strictly inside [yTop, yBot] = [112, 212] (ZERO waves outside illuminated beam!)
    const gapCenters = [138, 186];
    for (const yc of gapCenters) {
      // +1 upward ray (acoustic red)
      gapGroup.appendChild(el('line', {
        x1: xGapL + 3, y1: yc + 11, x2: xGapR - 6, y2: yc - 11,
        stroke: PAL.red, 'stroke-width': 1.85, opacity: 0.78
      }));
      gapGroup.appendChild(orientedArrow(xGapR - 3, yc - 12.5, -gapAngle, PAL.red, 3.3, 6.2));
      // -1 downward ray (acoustic blue)
      gapGroup.appendChild(el('line', {
        x1: xGapL + 3, y1: yc - 11, x2: xGapR - 6, y2: yc + 11,
        stroke: PAL.blue, 'stroke-width': 1.85, opacity: 0.78
      }));
      gapGroup.appendChild(orientedArrow(xGapR - 3, yc + 12.5, gapAngle, PAL.blue, 3.3, 6.2));
    }
    const gapPulses = [];
    for (let i = 0; i < gapCenters.length; i++) {
      const pUp = el('line', { stroke: PAL.red, 'stroke-width': 2.7, 'stroke-linecap': 'round', opacity: 0 });
      const pDn = el('line', { stroke: PAL.blue, 'stroke-width': 2.7, 'stroke-linecap': 'round', opacity: 0 });
      gapGroup.appendChild(pUp);
      gapGroup.appendChild(pDn);
      gapPulses.push({ pUp, pDn, idx: i, yc: gapCenters[i] });
    }

    // Faithful JSV 647 Fig. 3/4c Comb-Tooth Space-Coiled Bilayer Metagrating
    // Each period alternates Cell 1 (short comb teeth + open channel) & Cell 2 (deep interdigitated teeth)
    const gratingGroup = el('g');
    svg.appendChild(gratingGroup);
    const nCells = 10;
    const cellH = (yGratBot - yGratTop) / nCells; // 19.2 px
    const patternL1 = [1, 1, 2, 2, 1, 1, 2, 2, 1, 1];
    const patternL2 = [2, 2, 1, 1, 2, 2, 1, 1, 2, 2];

    for (const [lx, pattern] of [[xL1, patternL1], [xL2, patternL2]]) {
      // Clean channel backdrop + outer vertical frame
      gratingGroup.appendChild(el('rect', {
        x: lx, y: yGratTop, width: layerW, height: yGratBot - yGratTop,
        fill: '#ffffff', stroke: PAL.ink, 'stroke-width': 1.3
      }));
      for (let i = 0; i < nCells; i++) {
        const cy = yGratTop + i * cellH;
        const type = pattern[i];
        // Coupling-suppression horizontal partition wall between unit cells
        if (i > 0) {
          gratingGroup.appendChild(el('line', {
            x1: lx, y1: cy.toFixed(1), x2: lx + layerW, y2: cy.toFixed(1),
            stroke: PAL.ink, 'stroke-width': 1.3
          }));
        }
        if (type === 1) {
          // Cell 1 (Fig. 3a-b left): solid backing slab along lower wall + 3 short comb teeth + wide open passage
          gratingGroup.appendChild(el('rect', {
            x: lx + 0.6, y: (cy + cellH - 4.2).toFixed(1), width: layerW - 1.2, height: 3.8,
            fill: PAL.ink
          }));
          for (const tx of [lx + 6.5, lx + 14.0, lx + 21.5]) {
            gratingGroup.appendChild(el('line', {
              x1: tx.toFixed(1), y1: (cy + cellH - 3.6).toFixed(1),
              x2: tx.toFixed(1), y2: (cy + cellH - 8.8).toFixed(1),
              stroke: PAL.ink, 'stroke-width': 1.8, 'stroke-linecap': 'square'
            }));
          }
        } else {
          // Cell 2 (Fig. 3b right): deep alternating interdigitated comb teeth from both walls (pi phase shift!)
          const teethX = [lx + 5.5, lx + 11.2, lx + 16.8, lx + 22.5];
          teethX.forEach((tx, idxT) => {
            if (idxT % 2 === 0) {
              gratingGroup.appendChild(el('line', {
                x1: tx.toFixed(1), y1: (cy + 0.8).toFixed(1),
                x2: tx.toFixed(1), y2: (cy + cellH * 0.68).toFixed(1),
                stroke: PAL.ink, 'stroke-width': 1.85, 'stroke-linecap': 'square'
              }));
            } else {
              gratingGroup.appendChild(el('line', {
                x1: tx.toFixed(1), y1: (cy + cellH - 0.8).toFixed(1),
                x2: tx.toFixed(1), y2: (cy + cellH * 0.32).toFixed(1),
                stroke: PAL.ink, 'stroke-width': 1.85, 'stroke-linecap': 'square'
              }));
            }
          });
        }
      }
    }

    addText(svg, xL1 + layerW / 2, 56, 'L1', { size: 13, weight: '700', color: PAL.ink });
    addText(svg, xL2 + layerW / 2, 56, 'L2', { size: 13, weight: '700', color: PAL.ink });
    addText(svg, (xGapL + xGapR) / 2, 276, '±1 → 0th', { size: 13, weight: '700', color: PAL.blue });

    // Right Output: Canceled uniform interior + sharp opposite-polarity red (+) / blue (-) edge beams
    const xOutL = 348;
    const xOutR = 478;
    svg.appendChild(el('rect', { x: xOutL, y: yTop - 15, width: xOutR - xOutL, height: 30, rx: 6, fill: PAL.red, opacity: 0.08 }));
    svg.appendChild(el('rect', { x: xOutL, y: yTop - 7, width: xOutR - xOutL, height: 14, rx: 4, fill: PAL.red, opacity: 0.11 }));
    svg.appendChild(el('rect', { x: xOutL, y: yBot - 15, width: xOutR - xOutL, height: 30, rx: 6, fill: PAL.blue, opacity: 0.08 }));
    svg.appendChild(el('rect', { x: xOutL, y: yBot - 7, width: xOutR - xOutL, height: 14, rx: 4, fill: PAL.blue, opacity: 0.11 }));

    const topWaveFill = el('path', { fill: PAL.red, opacity: 0.24 });
    const topWaveLine = el('path', { fill: 'none', stroke: PAL.red, 'stroke-width': 2.2, 'stroke-linejoin': 'round' });
    const botWaveFill = el('path', { fill: PAL.blue, opacity: 0.24 });
    const botWaveLine = el('path', { fill: 'none', stroke: PAL.blue, 'stroke-width': 2.2, 'stroke-linejoin': 'round' });
    svg.appendChild(topWaveFill);
    svg.appendChild(topWaveLine);
    svg.appendChild(botWaveFill);
    svg.appendChild(botWaveLine);

    addText(svg, 417, 166, 'Interior canceled → 0', { size: 13, weight: '600', color: PAL.muted });

    // Right output derivative profile ∂p/∂x (zero axis x=522; + red peak top, - blue peak bottom)
    svg.appendChild(el('line', { x1: 522, y1: 66, x2: 522, y2: 260, stroke: PAL.hairline, 'stroke-width': 1.2 }));
    let dTopFill = `M 522 ${yTop - 28} `;
    let dBotFill = `M 522 ${yBot - 28} `;
    let dOutLine = '';
    for (let y = 68; y <= 258; y += 2) {
      const v = envOut(y);
      const px = 522 + 34 * v;
      dOutLine += (y === 68 ? 'M ' : 'L ') + `${px.toFixed(1)} ${y} `;
      if (y >= yTop - 28 && y <= yTop + 28) dTopFill += `L ${px.toFixed(1)} ${y} `;
      if (y >= yBot - 28 && y <= yBot + 28) dBotFill += `L ${px.toFixed(1)} ${y} `;
    }
    dTopFill += `L 522 ${yTop + 28} Z`;
    dBotFill += `L 522 ${yBot + 28} Z`;
    svg.appendChild(el('path', { d: dTopFill, fill: PAL.red, opacity: 0.20 }));
    svg.appendChild(el('path', { d: dBotFill, fill: PAL.blue, opacity: 0.20 }));
    svg.appendChild(el('path', { d: dOutLine, fill: 'none', stroke: PAL.ink, 'stroke-width': 2.1 }));
    svg.appendChild(el('circle', { cx: 556, cy: yTop, r: 3.3, fill: PAL.red }));
    svg.appendChild(el('circle', { cx: 488, cy: yBot, r: 3.3, fill: PAL.blue }));
    addText(svg, 552, yTop - 12, '+', { size: 14.5, weight: '700', color: PAL.red });
    addText(svg, 492, yBot + 22, '−', { size: 14.5, weight: '700', color: PAL.blue });

    // Slim vertical "Edge image" detector strip on far right (x=570..582): pale/blank interior, ONLY top & bottom edges lit!
    svg.appendChild(el('rect', {
      x: 570, y: 66, width: 12, height: 192, rx: 2,
      fill: '#eef2f6', stroke: '#bac8d4', 'stroke-width': 1.1
    }));
    // Lit red top-edge band & lit blue bottom-edge band (soft glow + vivid core)
    svg.appendChild(el('rect', { x: 571, y: yTop - 11, width: 10, height: 22, rx: 2, fill: PAL.red, opacity: 0.26 }));
    svg.appendChild(el('rect', { x: 571, y: yTop - 5, width: 10, height: 10, rx: 1.5, fill: PAL.red, opacity: 0.94 }));
    svg.appendChild(el('rect', { x: 571, y: yBot - 11, width: 10, height: 22, rx: 2, fill: PAL.blue, opacity: 0.26 }));
    svg.appendChild(el('rect', { x: 571, y: yBot - 5, width: 10, height: 10, rx: 1.5, fill: PAL.blue, opacity: 0.94 }));
    addText(svg, 584, 56, 'Edge', { size: 13, weight: '700', color: PAL.ink, anchor: 'end' });

    // Clean propagation direction arrows in quiet lower zone
    svg.appendChild(el('line', { x1: 144, y1: 252, x2: 198, y2: 252, stroke: PAL.muted, 'stroke-width': 1.3 }));
    svg.appendChild(arrowHead(203, 252, 1, PAL.muted));
    svg.appendChild(el('line', { x1: 386, y1: 252, x2: 440, y2: 252, stroke: PAL.muted, 'stroke-width': 1.3 }));
    svg.appendChild(arrowHead(445, 252, 1, PAL.muted));

    // Top header strip (>= 13px, separated nodes -> zero overlap)
    addText(svg, 128, 24, 'Filled beam', { size: 14, weight: '700', color: PAL.blue, anchor: 'end' });
    const pinSym = el('text', {
      x: 134, y: 24, 'font-family': FONT_MATH, 'font-size': 14.5, 'font-style': 'italic',
      fill: PAL.blue, 'text-anchor': 'start'
    });
    pinSym.appendChild(el('tspan', {}, 'p'));
    pinSym.appendChild(el('tspan', { 'font-family': FONT_SANS, 'font-style': 'normal', 'font-size': 10.5, dy: 2.5 }, 'in'));
    pinSym.appendChild(el('tspan', { dy: -2.5 }, '(x)'));
    svg.appendChild(pinSym);

    addText(svg, 294, 24, 'Bilayer metagrating', { size: 14, weight: '700', color: PAL.ink });

    addText(svg, 496, 24, 'Edge peaks', { size: 14, weight: '700', color: PAL.red, anchor: 'end' });
    addText(svg, 502, 24, '∂p/∂x', { math: true, italic: true, size: 14.5, weight: '400', color: PAL.red, anchor: 'start' });

    // Bottom footer strip
    addText(svg, 114, 306, 'Uniform interior beam', { size: 13, weight: '600', color: PAL.muted });
    addText(svg, 294, 306, 'Lens-free · compact slab', { size: 13, weight: '600', color: PAL.muted });
    addText(svg, 492, 306, 'Passive edge image', { size: 13, weight: '700', color: PAL.red });

    const kOut = (2 * Math.PI) / 28;
    const spanOut = xOutR - xOutL;

    return t => {
      const shift = (t * 24) % lamIn;

      // Update continuous acoustic red (+) & blue (-) wavefront crests inside illuminated beam
      for (const c of inCrests) {
        const xP = xInL - lamIn + c.idx * lamIn + shift;
        const xN = xP + lamIn * 0.5;

        const opP = (xP >= xInL + 2 && xP <= xInR - 2)
          ? Math.min(1, (xP - xInL) / 14) * Math.min(1, (xInR - xP) / 14)
          : 0;
        if (opP > 0.01) {
          const bx = Math.max(xInL, xP - 5.5);
          const bw = Math.min(xInR, xP + 5.5) - bx;
          c.bandPos.setAttribute('x', bx.toFixed(1));
          c.bandPos.setAttribute('width', Math.max(0, bw).toFixed(1));
          c.bandPos.setAttribute('opacity', (0.19 * opP).toFixed(3));
          c.linePos.setAttribute('x1', xP.toFixed(1));
          c.linePos.setAttribute('x2', xP.toFixed(1));
          c.linePos.setAttribute('opacity', (0.76 * opP).toFixed(3));
        } else {
          c.bandPos.setAttribute('opacity', '0');
          c.linePos.setAttribute('opacity', '0');
        }

        const opN = (xN >= xInL + 2 && xN <= xInR - 2)
          ? Math.min(1, (xN - xInL) / 14) * Math.min(1, (xInR - xN) / 14)
          : 0;
        if (opN > 0.01) {
          const bx = Math.max(xInL, xN - 5.5);
          const bw = Math.min(xInR, xN + 5.5) - bx;
          c.bandNeg.setAttribute('x', bx.toFixed(1));
          c.bandNeg.setAttribute('width', Math.max(0, bw).toFixed(1));
          c.bandNeg.setAttribute('opacity', (0.19 * opN).toFixed(3));
          c.lineNeg.setAttribute('x1', xN.toFixed(1));
          c.lineNeg.setAttribute('x2', xN.toFixed(1));
          c.lineNeg.setAttribute('opacity', (0.74 * opN).toFixed(3));
        } else {
          c.bandNeg.setAttribute('opacity', '0');
          c.lineNeg.setAttribute('opacity', '0');
        }
      }

      // Animate oblique +/-1 phase pulses strictly inside illuminated [yTop, yBot]
      const uGap = (t * 0.72) % 1;
      for (const gp of gapPulses) {
        const frac = (uGap + gp.idx * 0.5) % 1;
        const x1 = xGapL + 4 + frac * (xGapR - xGapL - 14);
        const x2 = x1 + 9;
        const op = Math.sin(frac * Math.PI) * 0.94;
        const yUp1 = (gp.yc + 11) - frac * 20;
        gp.pUp.setAttribute('x1', x1.toFixed(1));
        gp.pUp.setAttribute('y1', yUp1.toFixed(1));
        gp.pUp.setAttribute('x2', x2.toFixed(1));
        gp.pUp.setAttribute('y2', (yUp1 - 4.4).toFixed(1));
        gp.pUp.setAttribute('opacity', op.toFixed(3));

        const yDn1 = (gp.yc - 11) + frac * 20;
        gp.pDn.setAttribute('x1', x1.toFixed(1));
        gp.pDn.setAttribute('y1', yDn1.toFixed(1));
        gp.pDn.setAttribute('x2', x2.toFixed(1));
        gp.pDn.setAttribute('y2', (yDn1 + 4.4).toFixed(1));
        gp.pDn.setAttribute('opacity', op.toFixed(3));
      }

      // Update continuous opposite-polarity oscillating edge beams (+ red top, - blue bottom)
      const phase = t * 2 * Math.PI * 0.80;
      let dTopL = '';
      let dTopF = `M ${xOutL} ${yTop} `;
      let dBotL = '';
      let dBotF = `M ${xOutL} ${yBot} `;
      for (let dx = 0; dx <= spanOut; dx += 2) {
        const x = xOutL + dx;
        const win = Math.min(1, dx / 16) * Math.min(1, (spanOut - dx) / 14);
        const wTop = 12.2 * win * Math.sin(kOut * dx - phase);
        const wBot = -wTop;
        const yt = yTop - wTop;
        const yb = yBot - wBot;
        dTopL += (dx === 0 ? 'M ' : 'L ') + `${x} ${yt.toFixed(1)} `;
        dTopF += `L ${x} ${yt.toFixed(1)} `;
        dBotL += (dx === 0 ? 'M ' : 'L ') + `${x} ${yb.toFixed(1)} `;
        dBotF += `L ${x} ${yb.toFixed(1)} `;
      }
      dTopF += `L ${xOutR} ${yTop} Z`;
      dBotF += `L ${xOutR} ${yBot} Z`;
      topWaveLine.setAttribute('d', dTopL);
      topWaveFill.setAttribute('d', dTopF);
      botWaveLine.setAttribute('d', dBotL);
      botWaveFill.setAttribute('d', dBotF);
    };
  }

  // =========================================================================
  // 2. ULTRASOUND TRANSMISSION THROUGH SOLID BARRIERS (Calm 8.4 s Cycle)
  //    Acoustic Red (reflection / bare) + Acoustic Blue (matched transmission).
  //    Slowed >2.3x (8.4 s cycle) with dual staggered pulses & persistent corridors.
  // =========================================================================
  function buildTransmission() {
    const svg = createSvg('transmission');
    if (!svg) return () => {};

    const xLeft = 18;
    const xMetaL = 250;
    const xBarL = 300;
    const xBarR = 332;
    const xRight = 582;

    svg.appendChild(el('rect', { x: xBarR, y: 34, width: xRight - xBarR, height: 118, fill: PAL.protectedBg }));
    svg.appendChild(el('rect', { x: xBarR, y: 192, width: xRight - xBarR, height: 102, fill: PAL.protectedBg }));
    svg.appendChild(el('line', { x1: 18, y1: 158, x2: 582, y2: 158, stroke: PAL.hairline, 'stroke-width': 1.1 }));

    function buildLane(yHdr, yWave, title, rightStat, isMatched) {
      const yBoxTop = yWave - 40;
      const yBoxBot = yWave + 38;
      const xFace = isMatched ? xMetaL : xBarL;

      addText(svg, 20, yHdr, title, { size: 14, weight: '700', color: isMatched ? PAL.blue : PAL.ink, anchor: 'start' });
      addText(svg, 580, yHdr, rightStat, { size: 13.5, weight: '700', color: isMatched ? PAL.blue : PAL.red, anchor: 'end' });

      // Persistent peak-amplitude envelope band on protected right side
      const bandHalf = isMatched ? 24 : 5.5;
      svg.appendChild(el('rect', {
        x: xBarR, y: yWave - bandHalf, width: xRight - xBarR, height: bandHalf * 2,
        fill: isMatched ? PAL.blue : PAL.muted, opacity: isMatched ? 0.085 : 0.06
      }));
      svg.appendChild(el('line', {
        x1: xBarR, y1: yWave - bandHalf, x2: xRight, y2: yWave - bandHalf,
        stroke: isMatched ? PAL.blue : PAL.muted, 'stroke-width': 0.9, 'stroke-dasharray': '4 4', opacity: isMatched ? 0.36 : 0.30
      }));
      svg.appendChild(el('line', {
        x1: xBarR, y1: yWave + bandHalf, x2: xRight, y2: yWave + bandHalf,
        stroke: isMatched ? PAL.blue : PAL.muted, 'stroke-width': 0.9, 'stroke-dasharray': '4 4', opacity: isMatched ? 0.36 : 0.30
      }));

      svg.appendChild(el('line', {
        x1: xLeft, y1: yWave, x2: xRight, y2: yWave,
        stroke: PAL.hairline, 'stroke-width': 1.05
      }));

      // Single-sided two-stage wire-EDM aluminum metamaterial (deep acoustic blue)
      if (isMatched) {
        svg.appendChild(el('rect', {
          x: xMetaL, y: yBoxTop, width: xBarL - xMetaL, height: yBoxBot - yBoxTop,
          fill: PAL.blue, rx: 1.5
        }));
        const rowH = (yBoxBot - yBoxTop - 8) / 3;
        for (let r = 0; r < 3; r++) {
          const ry = yBoxTop + 4 + r * rowH;
          svg.appendChild(el('rect', { x: xMetaL + 4, y: ry + 3, width: 13, height: rowH - 6, rx: 2, fill: '#f5f8fc' }));
          svg.appendChild(el('rect', { x: xMetaL + 21, y: ry + 4, width: 9, height: rowH - 8, rx: 2, fill: '#f5f8fc' }));
          svg.appendChild(el('rect', { x: xMetaL + 33, y: ry + 3, width: 13, height: rowH - 6, rx: 2, fill: '#f5f8fc' }));
        }
        svg.appendChild(el('line', {
          x1: xMetaL + 19, y1: yBoxTop + 2, x2: xMetaL + 19, y2: yBoxBot - 2,
          stroke: '#b8d3ee', 'stroke-width': 0.9, 'stroke-dasharray': '2 2'
        }));
      }

      // Identical 25 mm solid aluminum barrier
      svg.appendChild(el('rect', {
        x: xBarL, y: yBoxTop, width: xBarR - xBarL, height: yBoxBot - yBoxTop,
        fill: PAL.barrierFill, stroke: PAL.barrierEdge, 'stroke-width': 1.4
      }));
      for (let hy = yBoxTop + 9; hy < yBoxBot - 1; hy += 9) {
        svg.appendChild(el('line', {
          x1: xBarL + 2, y1: hy, x2: xBarR - 2, y2: hy - 7,
          stroke: PAL.barrierHatch, 'stroke-width': 1
        }));
      }
      if (!isMatched) {
        addText(svg, (xBarL + xBarR) / 2, yBoxTop - 8, '25 mm Al', { size: 13, weight: '700', color: PAL.barrierEdge });
      }

      // Directional translucent envelopes (acoustic blue incident + acoustic red reflected) under composite wave
      const envIncL = el('path', { fill: PAL.blue, opacity: 0.13 });
      const envRefL = el('path', { fill: PAL.red, opacity: isMatched ? 0.10 : 0.17 });
      const waveLeft = el('path', { fill: 'none', stroke: PAL.ink, 'stroke-width': 1.9, 'stroke-linejoin': 'round' });
      const envRight = el('path', { fill: isMatched ? PAL.blue : PAL.muted, opacity: isMatched ? 0.17 : 0.11 });
      const waveRight = el('path', { fill: 'none', stroke: isMatched ? PAL.blue : PAL.muted, 'stroke-width': isMatched ? 2.2 : 1.7, 'stroke-linejoin': 'round' });
      svg.appendChild(envIncL);
      svg.appendChild(envRefL);
      svg.appendChild(waveLeft);
      svg.appendChild(envRight);
      svg.appendChild(waveRight);

      // Persistent clean directional cues
      svg.appendChild(el('line', { x1: 112, y1: yWave - 32, x2: 158, y2: yWave - 32, stroke: PAL.red, 'stroke-width': 1.4 }));
      svg.appendChild(arrowHead(107, yWave - 32, -1, PAL.red));
      addText(svg, 136, yWave - 40, isMatched ? 'Low reflection' : 'Strong reflection', {
        size: 13, weight: '600', color: PAL.red
      });

      svg.appendChild(el('line', {
        x1: 432, y1: yWave - 32, x2: 482, y2: yWave - 32,
        stroke: isMatched ? PAL.blue : PAL.muted, 'stroke-width': 1.4
      }));
      svg.appendChild(arrowHead(487, yWave - 32, 1, isMatched ? PAL.blue : PAL.muted));
      addText(svg, 458, yWave - 40, isMatched ? '2.26× amp. (46.6× round-trip)' : '0.2× residual pulse', {
        size: 13, weight: isMatched ? '700' : '600', color: isMatched ? PAL.blue : PAL.muted
      });

      return { xFace, yWave, envIncL, envRefL, waveLeft, envRight, waveRight, isMatched };
    }

    const bare = buildLane(24, 100, 'Bare 25 mm solid barrier', '>94% energy reflected', false);
    const matched = buildLane(182, 248, '+ Single-sided wire-EDM metamaterial', '6.83× pulse energy', true);

    addText(svg, 578, 148, 'Protected / inaccessible side', { size: 13, weight: '600', color: PAL.muted, anchor: 'end' });

    const zLbl = el('text', {
      x: 20, y: 308, 'font-family': FONT_SANS, 'font-size': 13, 'font-weight': '600',
      fill: PAL.blue, 'text-anchor': 'start'
    });
    zLbl.appendChild(el('tspan', {}, 'Front face only ('));
    zLbl.appendChild(el('tspan', { 'font-family': FONT_MATH, 'font-style': 'italic', 'font-weight': '400' }, 'z'));
    zLbl.appendChild(el('tspan', { 'font-size': 10, dy: 2 }, 'in'));
    zLbl.appendChild(el('tspan', { dy: -2 }, ' ≈ '));
    zLbl.appendChild(el('tspan', { 'font-family': FONT_MATH, 'font-style': 'italic', 'font-weight': '400' }, 'z'));
    zLbl.appendChild(el('tspan', { 'font-size': 10, dy: 2 }, 'w'));
    zLbl.appendChild(el('tspan', { dy: -2 }, ')'));
    svg.appendChild(zLbl);

    addText(svg, 578, 308, 'Skull interior · sealed wall', { size: 13, weight: '600', color: PAL.muted, anchor: 'end' });

    const k = (2 * Math.PI) / 18;
    const sigmaP = 21;
    const envG = (x, xc) => Math.exp(-((x - xc) * (x - xc)) / (2 * sigmaP * sigmaP));
    const tone = (x, xc) => envG(x, xc) * Math.cos(k * (x - xc));

    function updateLane(lane, sBase) {
      const xFace = lane.xFace;
      const R = lane.isMatched ? 0.16 : 0.88;
      const T = lane.isMatched ? 0.85 : 0.20;
      const ampPx = 28;

      const phases = [sBase, (sBase + 0.5) % 1];
      const incCenters = phases.map(s => 10 + s * 610);
      const refCenters = incCenters.map(xc => 2 * xFace - xc);
      const trCenters = incCenters.map(xc => xc + (xBarR - xFace) - 10);

      let dL = '';
      let dIncT = '';
      const incBot = [];
      let dRefT = '';
      const refBot = [];
      for (let x = xLeft; x <= xFace; x += 2) {
        let vInc = 0, vRef = 0, eInc = 0, eRef = 0;
        for (let p = 0; p < 2; p++) {
          vInc += tone(x, incCenters[p]);
          vRef += R * tone(x, refCenters[p]);
          eInc = Math.max(eInc, envG(x, incCenters[p]));
          eRef = Math.max(eRef, R * envG(x, refCenters[p]));
        }
        const y = lane.yWave - ampPx * Math.max(-1.05, Math.min(1.05, vInc + vRef));
        dL += (x === xLeft ? 'M ' : 'L ') + `${x} ${y.toFixed(1)} `;
        dIncT += (x === xLeft ? 'M ' : 'L ') + `${x} ${(lane.yWave - ampPx * eInc).toFixed(1)} `;
        incBot.push(`${x} ${(lane.yWave + ampPx * eInc).toFixed(1)}`);
        dRefT += (x === xLeft ? 'M ' : 'L ') + `${x} ${(lane.yWave - ampPx * eRef).toFixed(1)} `;
        refBot.push(`${x} ${(lane.yWave + ampPx * eRef).toFixed(1)}`);
      }
      lane.waveLeft.setAttribute('d', dL);
      lane.envIncL.setAttribute('d', dIncT + 'L ' + incBot.reverse().join(' L ') + ' Z');
      lane.envRefL.setAttribute('d', dRefT + 'L ' + refBot.reverse().join(' L ') + ' Z');

      let dR = '';
      let dRT = '';
      const rBot = [];
      for (let x = xBarR; x <= xRight; x += 2) {
        let vTr = 0, eTr = 0;
        for (let p = 0; p < 2; p++) {
          vTr += T * tone(x, trCenters[p]);
          eTr = Math.max(eTr, T * envG(x, trCenters[p]));
        }
        const y = lane.yWave - ampPx * vTr;
        dR += (x === xBarR ? 'M ' : 'L ') + `${x} ${y.toFixed(1)} `;
        dRT += (x === xBarR ? 'M ' : 'L ') + `${x} ${(lane.yWave - ampPx * eTr).toFixed(1)} `;
        rBot.push(`${x} ${(lane.yWave + ampPx * eTr).toFixed(1)}`);
      }
      lane.waveRight.setAttribute('d', dR);
      lane.envRight.setAttribute('d', dRT + 'L ' + rBot.reverse().join(' L ') + ' Z');
    }

    return t => {
      // Calm 8.4 s cycle (>2.3x slower than 3.6 s) matching the gentle cadence of Cards 1, 3 & 4!
      const s = ((t / 8.4) + 0.22) % 1;
      updateLane(bare, s);
      updateLane(matched, s);
    };
  }

  // =========================================================================
  // 3. BROADBAND PLANAR ACOUSTIC METALENS (Flat Planar Lens · Acoustic Red/Blue)
  //    - Header says "Flat planar lens" (no "23-cell" or "hyperbolic")
  //    - Clean Intensity plot comparing ONLY w/ lens (~6x) red peak vs w/o lens (1x)
  // =========================================================================
  function buildFocusing() {
    const svg = createSvg('focusing');
    if (!svg) return () => {};

    const yF = 162;
    const xLensL = 158;
    const xLensR = 206;
    const xF = 370;
    const apHalf = 104;
    const thetaMax = Math.atan2(apHalf, xF - xLensR);

    svg.appendChild(el('line', {
      x1: 18, y1: yF, x2: 472, y2: yF,
      stroke: PAL.hairline, 'stroke-width': 1, 'stroke-dasharray': '4 4'
    }));
    const yFarBot = yF + Math.tan(thetaMax) * (468 - xF);
    const yFarTop = yF - Math.tan(thetaMax) * (468 - xF);
    svg.appendChild(el('path', {
      d: `M ${xLensR} ${yF - apHalf} L ${xF} ${yF} L 468 ${yFarBot.toFixed(1)} M ${xLensR} ${yF + apHalf} L ${xF} ${yF} L 468 ${yFarTop.toFixed(1)}`,
      fill: 'none', stroke: PAL.blue, 'stroke-width': 1, 'stroke-dasharray': '4 4', opacity: 0.36
    }));

    // Incident acoustic blue plane wavefronts
    const planeGroup = el('g');
    svg.appendChild(planeGroup);
    const lam = 26;
    const nPlane = 6;
    const planeFronts = [];
    for (let i = 0; i < nPlane; i++) {
      const band = el('line', {
        x1: 0, y1: yF - apHalf + 4, x2: 0, y2: yF + apHalf - 4,
        stroke: PAL.blue, 'stroke-width': 6.5, opacity: 0
      });
      const crest = el('line', {
        x1: 0, y1: yF - apHalf + 4, x2: 0, y2: yF + apHalf - 4,
        stroke: PAL.blue, 'stroke-width': 2.2, opacity: 0
      });
      planeGroup.appendChild(band);
      planeGroup.appendChild(crest);
      planeFronts.push({ band, crest, idx: i });
    }

    // Converging & diverging circular Huygens arcs in acoustic blue
    const arcGroup = el('g');
    svg.appendChild(arcGroup);
    const nConv = 7;
    const nDiv = 5;
    const convArcs = [];
    const divArcs = [];
    for (let i = 0; i < nConv; i++) {
      const glow = el('path', { fill: 'none', stroke: PAL.blue, 'stroke-width': 6.5, 'stroke-linecap': 'round', opacity: 0 });
      const core = el('path', { fill: 'none', stroke: PAL.blue, 'stroke-width': 2.1, 'stroke-linecap': 'round', opacity: 0 });
      arcGroup.appendChild(glow);
      arcGroup.appendChild(core);
      convArcs.push({ glow, core, idx: i });
    }
    for (let i = 0; i < nDiv; i++) {
      const glow = el('path', { fill: 'none', stroke: PAL.blue, 'stroke-width': 5.2, 'stroke-linecap': 'round', opacity: 0 });
      const core = el('path', { fill: 'none', stroke: PAL.blue, 'stroke-width': 1.8, 'stroke-linecap': 'round', opacity: 0 });
      arcGroup.appendChild(glow);
      arcGroup.appendChild(core);
      divArcs.push({ glow, core, idx: i });
    }

    // Diffraction-limited focal spot in acoustic red
    const focusOuter = el('ellipse', { cx: xF, cy: yF, rx: 22, ry: 11, fill: PAL.red, opacity: 0.16 });
    const focusMid = el('ellipse', { cx: xF, cy: yF, rx: 12.5, ry: 6.2, fill: PAL.red, opacity: 0.34 });
    const focusCore = el('ellipse', { cx: xF, cy: yF, rx: 5.8, ry: 3.2, fill: PAL.red, opacity: 0.94 });
    svg.appendChild(focusOuter);
    svg.appendChild(focusMid);
    svg.appendChild(focusCore);

    svg.appendChild(el('line', { x1: xF, y1: yF - 25, x2: xF, y2: yF - 14, stroke: PAL.red, 'stroke-width': 1.2 }));
    svg.appendChild(el('line', { x1: xF, y1: yF + 14, x2: xF, y2: yF + 25, stroke: PAL.red, 'stroke-width': 1.2 }));
    addText(svg, xF, yF - 32, 'F', { math: true, italic: true, size: 15, weight: '700', color: PAL.red });
    addText(svg, xF, yF + 42, '0.56λ', { size: 13.5, weight: '700', color: PAL.red });

    // Graded refractive-index flat space-coiled planar lens (faithful Fig. 7a geometry)
    const lensGroup = el('g');
    svg.appendChild(lensGroup);
    const nCells = 23;
    const cellH = (apHalf * 2) / nCells;
    const lensW = xLensR - xLensL;
    const maxDrop = Math.sqrt(1 + 0.85 * 0.85) - 1;

    lensGroup.appendChild(el('rect', {
      x: xLensL, y: yF - apHalf, width: lensW, height: apHalf * 2, rx: 1.5,
      fill: '#eef3f9', stroke: PAL.ink, 'stroke-width': 1.2
    }));

    for (let idx = 0; idx < nCells; idx++) {
      const i = idx - 11;
      const rNorm = Math.abs(i) / 11;
      const drop = (Math.sqrt(1 + (0.85 * rNorm) * (0.85 * rNorm)) - 1) / maxDrop;
      const g = Math.max(0.08, 1.0 - 0.92 * drop);
      const cy = (yF - apHalf) + idx * cellH;

      if (idx > 0) {
        lensGroup.appendChild(el('line', {
          x1: xLensL, y1: cy.toFixed(1), x2: xLensR, y2: cy.toFixed(1),
          stroke: PAL.ink, 'stroke-width': 1.05
        }));
      }

      const coilSpan = 4 + g * (lensW - 10);
      const xStart = (xLensL + xLensR - coilSpan) / 2;
      const nBaffles = Math.max(2, Math.round(2 + g * 6));
      const bStep = coilSpan / nBaffles;
      const baffleDepth = cellH * (0.28 + 0.34 * g);

      lensGroup.appendChild(el('rect', {
        x: xStart.toFixed(1), y: (cy + 0.8).toFixed(1),
        width: coilSpan.toFixed(1), height: (cellH - 1.6).toFixed(1),
        fill: PAL.blue, opacity: (0.08 + 0.22 * g).toFixed(2)
      }));

      let dBaf = '';
      for (let b = 0; b < nBaffles; b++) {
        const bx = xStart + (b + 0.5) * bStep;
        if (b % 2 === 0) {
          dBaf += `M ${bx.toFixed(1)} ${(cy + 0.6).toFixed(1)} V ${(cy + 0.6 + baffleDepth).toFixed(1)} `;
        } else {
          dBaf += `M ${bx.toFixed(1)} ${(cy + cellH - 0.6).toFixed(1)} V ${(cy + cellH - 0.6 - baffleDepth).toFixed(1)} `;
        }
      }
      lensGroup.appendChild(el('path', {
        d: dBaf, fill: 'none', stroke: PAL.ink, 'stroke-width': 1.25, 'stroke-linecap': 'square'
      }));
    }

    // Right Focal-Plane Transverse Intensity Profile: CLEAN w/ lens (~6x) vs w/o lens (1x) ONLY!
    const xPlot0 = 494;
    const xBase1 = 508;
    const xPeakMax = 578;
    svg.appendChild(el('line', { x1: xPlot0, y1: yF - apHalf, x2: xPlot0, y2: yF + apHalf, stroke: PAL.hairline, 'stroke-width': 1.2 }));
    svg.appendChild(el('line', {
      x1: xBase1, y1: yF - apHalf, x2: xBase1, y2: yF + apHalf,
      stroke: PAL.muted, 'stroke-width': 1.4, 'stroke-dasharray': '5 4', opacity: 0.78
    }));
    addText(svg, xBase1 + 2, yF - apHalf - 6, '1×', { size: 13, weight: '600', color: PAL.muted });

    const intensityAt = y => {
      const dy = y - yF;
      const main = 5.75 * Math.exp(-(dy * dy) / (2 * 10.2 * 10.2));
      const side = 0.42 * Math.exp(-Math.pow(Math.abs(dy) - 27, 2) / (2 * 6.5 * 6.5));
      return 0.22 + main + side;
    };
    let dIntFill = `M ${xPlot0} ${yF - apHalf} `;
    let dIntLine = '';
    for (let y = yF - apHalf; y <= yF + apHalf; y += 2) {
      const val = intensityAt(y);
      const px = xPlot0 + (val / 6.0) * (xPeakMax - xPlot0);
      dIntFill += `L ${px.toFixed(1)} ${y} `;
      dIntLine += (y === yF - apHalf ? 'M ' : 'L ') + `${px.toFixed(1)} ${y} `;
    }
    dIntFill += `L ${xPlot0} ${yF + apHalf} Z`;
    svg.appendChild(el('path', { d: dIntFill, fill: PAL.red, opacity: 0.17 }));
    svg.appendChild(el('path', { d: dIntLine, fill: 'none', stroke: PAL.red, 'stroke-width': 2.2 }));
    svg.appendChild(el('circle', { cx: xPeakMax, cy: yF, r: 3.5, fill: PAL.red }));
    addText(svg, 558, yF - 32, 'w/ lens', { size: 13, weight: '700', color: PAL.red });
    addText(svg, 560, yF - 15, '~6×', { size: 13.5, weight: '700', color: PAL.red });

    // Clean w/o lens label with short leader to the 1x baseline (zero invented Uncomp. curve!)
    svg.appendChild(el('line', {
      x1: xBase1 + 3, y1: yF + 44, x2: xBase1 + 17, y2: yF + 44,
      stroke: PAL.muted, 'stroke-width': 1.1
    }));
    addText(svg, xBase1 + 22, yF + 48, 'w/o lens', { size: 13, weight: '600', color: PAL.muted, anchor: 'start' });

    // Top header labels (Flat planar lens — no 23-cell)
    addText(svg, 66, 24, 'Plane wave', { size: 13.5, weight: '700', color: PAL.muted });
    addText(svg, 182, 24, 'Flat planar lens', { size: 13.5, weight: '700', color: PAL.ink });
    addText(svg, 364, 24, 'Broadband focus (2.5–5.5 kHz)', { size: 13.5, weight: '700', color: PAL.blue });
    addText(svg, 542, 24, 'Intensity', { size: 13.5, weight: '700', color: PAL.red });

    addText(svg, 20, 306, 'Visco-thermal loss & thin-wall elasticity modeled', { size: 13, weight: '600', color: PAL.muted, anchor: 'start' });
    addText(svg, 582, 306, '~6× gain · 0.56λ FWHM', { size: 13, weight: '700', color: PAL.red, anchor: 'end' });

    const maxRConv = xF - xLensR;
    const maxRDiv = 466 - xF;

    return t => {
      const shift = (t * 25) % lam;

      for (const f of planeFronts) {
        const x = 16 + f.idx * lam + shift;
        const vis = x >= 20 && x <= xLensL - 3;
        const op = vis ? Math.min(1, (x - 18) / 14) * Math.min(1, (xLensL - x) / 10) : 0;
        f.band.setAttribute('x1', x.toFixed(1));
        f.band.setAttribute('x2', x.toFixed(1));
        f.band.setAttribute('opacity', (op * 0.14).toFixed(3));
        f.crest.setAttribute('x1', x.toFixed(1));
        f.crest.setAttribute('x2', x.toFixed(1));
        f.crest.setAttribute('opacity', (op * 0.80).toFixed(3));
      }

      for (const a of convArcs) {
        const r = maxRConv - ((a.idx * lam + shift) % (nConv * lam));
        if (r < 12 || r > maxRConv - 4) {
          a.glow.setAttribute('opacity', '0');
          a.core.setAttribute('opacity', '0');
          continue;
        }
        const x1 = xF - r * Math.cos(thetaMax);
        const y1 = yF - r * Math.sin(thetaMax);
        const y2 = yF + r * Math.sin(thetaMax);
        const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 0 ${x1.toFixed(1)} ${y2.toFixed(1)}`;
        const fadeIn = Math.min(1, (maxRConv - 4 - r) / 18);
        const fadeFocus = Math.min(1, (r - 10) / 14);
        const intensity = 0.52 + 0.48 * (1 - r / maxRConv);
        const op = Math.max(0, fadeIn * fadeFocus * intensity);
        a.glow.setAttribute('d', d);
        a.core.setAttribute('d', d);
        a.glow.setAttribute('opacity', (op * 0.16).toFixed(3));
        a.core.setAttribute('opacity', (op * 0.88).toFixed(3));
      }

      for (const a of divArcs) {
        const r = ((a.idx * lam + shift) % (nDiv * lam)) + 14;
        if (r > maxRDiv) {
          a.glow.setAttribute('opacity', '0');
          a.core.setAttribute('opacity', '0');
          continue;
        }
        const x1 = xF + r * Math.cos(thetaMax);
        const y1 = yF - r * Math.sin(thetaMax);
        const y2 = yF + r * Math.sin(thetaMax);
        const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x1.toFixed(1)} ${y2.toFixed(1)}`;
        const op = Math.min(1, (r - 12) / 14) * Math.max(0, 1 - r / maxRDiv) * 0.72;
        a.glow.setAttribute('d', d);
        a.core.setAttribute('d', d);
        a.glow.setAttribute('opacity', (op * 0.14).toFixed(3));
        a.core.setAttribute('opacity', op.toFixed(3));
      }

      const pulseF = 0.86 + 0.14 * Math.sin(t * 2 * Math.PI * 1.05);
      focusMid.setAttribute('opacity', (0.35 * pulseF).toFixed(3));
    };
  }

  // =========================================================================
  // 4. NOISE & VIBRATION CONTROL (Acoustic Red/Blue + Tip-Only Localized ABH)
  //    - Removed ±A_0 label above bare vibrating plate
  //    - Inside Capsule ABH inset: thick outer spiral (~70%) stays virtually still,
  //      while intense short-wavelength flexural vibration localizes vividly
  //      exclusively in the razor-thin viscoelastic-coated inner free tip!
  // =========================================================================
  function buildDamping() {
    const svg = createSvg('damping');
    if (!svg) return () => {};

    const x0 = 32;
    const x1 = 368;
    const L = x1 - x0;
    const yBare = 114;
    const yDamp = 264;

    svg.appendChild(el('line', { x1: 18, y1: 158, x2: 382, y2: 158, stroke: PAL.hairline, 'stroke-width': 1.1 }));

    addText(svg, 20, 24, 'Bare plate / wall', { size: 14, weight: '700', color: PAL.ink, anchor: 'start' });
    addText(svg, 380, 24, 'Large bending & noise', { size: 13, weight: '700', color: PAL.red, anchor: 'end' });

    addText(svg, 20, 182, '+ Capsule spiral ABH', { size: 14, weight: '700', color: PAL.blue, anchor: 'start' });
    addText(svg, 380, 182, '−14 to 21 dB · 87% lighter', { size: 13, weight: '700', color: PAL.blue, anchor: 'end' });

    const modePath = (yBase, amp) => {
      let d = '';
      for (let i = 0; i <= 56; i++) {
        const u = i / 56;
        const x = x0 + u * L;
        const y = yBase - amp * Math.sin(2 * Math.PI * u);
        d += (i === 0 ? 'M ' : 'L ') + `${x.toFixed(1)} ${y.toFixed(1)} `;
      }
      return d;
    };

    // --- TOP LEFT: BARE STRUCTURAL WALL (no ±A_0 label!) ---
    const A_bare = 22;
    svg.appendChild(el('line', { x1: x0, y1: yBare, x2: x1, y2: yBare, stroke: PAL.hairline, 'stroke-width': 1 }));
    svg.appendChild(el('path', {
      d: modePath(yBare, A_bare), fill: 'none', stroke: PAL.red, 'stroke-width': 1.1, 'stroke-dasharray': '4 3', opacity: 0.45
    }));
    svg.appendChild(el('path', {
      d: modePath(yBare, -A_bare), fill: 'none', stroke: PAL.red, 'stroke-width': 1.1, 'stroke-dasharray': '4 3', opacity: 0.45
    }));

    const radArcs = [];
    for (const ax of [x0 + 0.25 * L, x0 + 0.75 * L]) {
      for (let j = 0; j < 3; j++) {
        const arc = el('path', { fill: 'none', stroke: PAL.red, 'stroke-width': 1.6, 'stroke-linecap': 'round', opacity: 0 });
        svg.appendChild(arc);
        radArcs.push({ node: arc, cx: ax, cy: yBare - 24, idx: j });
      }
    }

    const bareWall = el('path', {
      d: modePath(yBare, A_bare), fill: 'none', stroke: PAL.ink, 'stroke-width': 4.4, 'stroke-linecap': 'round'
    });
    svg.appendChild(bareWall);
    for (const px of [x0, x1]) {
      svg.appendChild(el('polygon', { points: `${px},${yBare + 3} ${px - 6.5},${yBare + 13} ${px + 6.5},${yBare + 13}`, fill: PAL.ink }));
    }

    // --- BOTTOM LEFT: WALL + COMPACT MAGNETIC CAPSULE ABH (Acoustic Blue) ---
    const A_damp = 3.6;
    svg.appendChild(el('line', { x1: x0, y1: yDamp, x2: x1, y2: yDamp, stroke: PAL.hairline, 'stroke-width': 1 }));
    svg.appendChild(el('path', {
      d: modePath(yDamp, A_bare), fill: 'none', stroke: PAL.red, 'stroke-width': 1, 'stroke-dasharray': '3 4', opacity: 0.22
    }));
    svg.appendChild(el('path', {
      d: modePath(yDamp, -A_bare), fill: 'none', stroke: PAL.red, 'stroke-width': 1, 'stroke-dasharray': '3 4', opacity: 0.22
    }));
    svg.appendChild(el('path', {
      d: modePath(yDamp, A_damp), fill: 'none', stroke: PAL.blue, 'stroke-width': 1.1, 'stroke-dasharray': '3 2', opacity: 0.55
    }));
    svg.appendChild(el('path', {
      d: modePath(yDamp, -A_damp), fill: 'none', stroke: PAL.blue, 'stroke-width': 1.1, 'stroke-dasharray': '3 2', opacity: 0.55
    }));

    const xMount = x0 + 0.25 * L;
    const capGroup = el('g');
    svg.appendChild(capGroup);
    capGroup.appendChild(el('rect', {
      x: xMount - 17, y: yDamp - 28, width: 34, height: 24, rx: 2,
      fill: '#eef4fa', stroke: PAL.blue, 'stroke-width': 1.7
    }));
    capGroup.appendChild(el('rect', {
      x: xMount - 13, y: yDamp - 5.5, width: 26, height: 3.5, rx: 0.8,
      fill: PAL.red
    }));
    capGroup.appendChild(el('circle', { cx: xMount, cy: yDamp - 16, r: 7.5, fill: 'none', stroke: PAL.ink, 'stroke-width': 1.8 }));
    capGroup.appendChild(el('circle', { cx: xMount, cy: yDamp - 16, r: 4.2, fill: 'none', stroke: PAL.ink, 'stroke-width': 1.2 }));
    capGroup.appendChild(el('circle', { cx: xMount, cy: yDamp - 16, r: 1.9, fill: PAL.red }));

    svg.appendChild(el('path', {
      d: `M ${(xMount + 17).toFixed(1)} ${(yDamp - 19).toFixed(1)} L 210 214 L 398 214`,
      fill: 'none', stroke: PAL.blue, 'stroke-width': 1.2, 'stroke-dasharray': '4 3', opacity: 0.80
    }));
    svg.appendChild(arrowHead(398, 214, 1, PAL.blue, 3.6, 6.4));

    const dampedWall = el('path', {
      d: modePath(yDamp, A_damp), fill: 'none', stroke: PAL.ink, 'stroke-width': 4.4, 'stroke-linecap': 'round'
    });
    svg.appendChild(dampedWall);
    for (const px of [x0, x1]) {
      svg.appendChild(el('polygon', { points: `${px},${yDamp + 3} ${px - 6.5},${yDamp + 13} ${px + 6.5},${yDamp + 13}`, fill: PAL.ink }));
    }

    addText(svg, 20, 306, 'Up to 16 dB radiated sound power drop', { size: 13, weight: '600', color: PAL.muted, anchor: 'start' });

    // --- RIGHT COLUMN: MAGNIFIED CAPSULE ABH CROSS-SECTION INSET ---
    const ix = 398;
    const iw = 188;
    const icx = ix + iw / 2;
    svg.appendChild(el('rect', {
      x: ix, y: 14, width: iw, height: 292, rx: 6,
      fill: PAL.panelBg, stroke: '#c6d2dc', 'stroke-width': 1.2
    }));
    addText(svg, icx, 36, 'Capsule ABH inset', { size: 14, weight: '700', color: PAL.ink });

    addText(svg, icx - 16, 56, 'h(x)', { math: true, italic: true, size: 13.5, weight: '400', color: PAL.blue, anchor: 'end' });
    addText(svg, icx - 4, 56, '∝', { math: false, italic: false, size: 13.5, weight: '400', color: PAL.blue, anchor: 'middle' });
    addText(svg, icx + 8, 56, 'x² taper', { math: true, italic: true, size: 13.5, weight: '400', color: PAL.blue, anchor: 'start' });

    // Enclosure wall top strip + magnetic mount + isolating capsule box (acoustic blue shell)
    svg.appendChild(el('rect', {
      x: ix + 18, y: 68, width: iw - 36, height: 9,
      fill: PAL.barrierFill, stroke: PAL.barrierEdge, 'stroke-width': 1.1
    }));
    for (let hx = ix + 24; hx < ix + iw - 18; hx += 9) {
      svg.appendChild(el('line', { x1: hx, y1: 77, x2: hx - 5, y2: 68, stroke: PAL.barrierHatch, 'stroke-width': 0.9 }));
    }
    svg.appendChild(el('path', {
      d: `M ${ix + 30} 77 V 222 H ${ix + iw - 30} V 77`,
      fill: '#ffffff', stroke: PAL.blue, 'stroke-width': 2.2
    }));
    svg.appendChild(el('rect', { x: icx - 4, y: 77, width: 26, height: 4, fill: PAL.red }));
    svg.appendChild(el('rect', { x: icx - 4, y: 81, width: 26, height: 18, fill: PAL.ink }));

    // Power-law tapered Archimedean spiral cantilever geometry
    const sCx = icx;
    const sCy = 150;
    const thMax = 2.65 * 2 * Math.PI;
    const rTip = 11;
    const rBase = 53;
    const bRate = (rBase - rTip) / thMax;
    const nPts = 150;
    const spine = [];

    for (let i = 0; i <= nPts; i++) {
      const s = i / nPts; // 0 = thick mounting root (barely moves), 1 = razor-thin tip (vibrates vividly!)
      const th = thMax * (1 - s);
      const r = rTip + bRate * th;
      const phi = th - thMax - Math.PI / 2;
      const cx = sCx + r * Math.cos(phi);
      const cy = sCy + r * Math.sin(phi);
      const tx = bRate * Math.cos(phi) - r * Math.sin(phi);
      const ty = bRate * Math.sin(phi) + r * Math.cos(phi);
      const tLen = Math.hypot(tx, ty) || 1;
      const nx = -ty / tLen;
      const ny = tx / tLen;
      const halfH = 0.65 + 3.15 * Math.pow(1 - s, 1.65);
      spine.push({ x: cx, y: cy, nx, ny, s, halfH });
    }

    // ONE single physically deforming tapered spiral cantilever (ZERO double-spiral overlay!):
    // Outer rigid structural portion (s in [0, 0.66], dark slate) joins seamlessly at s=0.66
    // into the viscoelastic-coated thin inner tip (s in [0.66, 1.0], acoustic red).
    const tipStartIdx = Math.floor(nPts * 0.66);
    const tipPt = spine[spine.length - 1];
    const tipGlow = el('circle', { cx: tipPt.x.toFixed(1), cy: tipPt.y.toFixed(1), r: 8.5, fill: PAL.red, opacity: 0.14 });
    svg.appendChild(tipGlow);

    const spiralOuterPoly = el('path', { fill: '#223341' });
    const spiralTipPoly = el('path', { fill: PAL.red });
    svg.appendChild(spiralOuterPoly);
    svg.appendChild(spiralTipPoly);

    // 2 airy, well-spaced inset footer lines
    addText(svg, icx, 254, 'Vibration localized at tip', { size: 13, weight: '700', color: PAL.red });
    addText(svg, icx, 280, 'Magnetic snap-on capsule', { size: 13, weight: '600', color: PAL.muted });

    return t => {
      const omegaT = t * 2 * Math.PI * 0.56 + 0.45;
      const c = Math.cos(omegaT);

      bareWall.setAttribute('d', modePath(yBare, A_bare * c));
      dampedWall.setAttribute('d', modePath(yDamp, A_damp * c));

      const dyMount = -(A_damp * c);
      capGroup.setAttribute('transform', `translate(0 ${dyMount.toFixed(2)})`);

      for (const a of radArcs) {
        const prog = ((t * 0.52) + a.idx / 3) % 1;
        const r = 12 + prog * 42;
        const xL = a.cx - r * 0.82;
        const xR = a.cx + r * 0.82;
        const yBase = a.cy - prog * 14;
        const yCtrl = Math.max(36, yBase - r * 0.62);
        a.node.setAttribute('d', `M ${xL.toFixed(1)} ${yBase.toFixed(1)} Q ${a.cx.toFixed(1)} ${yCtrl.toFixed(1)} ${xR.toFixed(1)} ${yBase.toFixed(1)}`);
        a.node.setAttribute('opacity', ((1 - prog) * 0.68).toFixed(3));
      }

      // Single continuous tapered spiral beam centerline deforming with A(s) ∝ s^4.0:
      // Outer ~68% stays rock-steady (<0.2 px); thin red-coated inner tip physically bends & oscillates!
      const tipPhase = t * 2 * Math.PI * 1.35 + 0.75;
      const rootOut = [], rootIn = [];
      const tipOut = [], tipIn = [];
      let lastTipX = tipPt.x;
      let lastTipY = tipPt.y;

      for (let i = 0; i <= nPts; i++) {
        const p = spine[i];
        const s = p.s;
        // Steep power-law localization A(s) ~ s^3.8 with compressed short flexural wavelength near tip
        const localPhi = 24 * Math.pow(s, 2.4);
        const disp = 3.6 * Math.pow(s, 3.8) * Math.sin(localPhi - tipPhase);
        const bx = p.x + p.nx * disp;
        const by = p.y + p.ny * disp;
        // Pure continuous taper with zero thickness discontinuity at the slate-to-red coating boundary
        const hDraw = p.halfH;
        const ptOut = `${(bx + p.nx * hDraw).toFixed(1)} ${(by + p.ny * hDraw).toFixed(1)}`;
        const ptIn = `${(bx - p.nx * hDraw).toFixed(1)} ${(by - p.ny * hDraw).toFixed(1)}`;

        if (i <= tipStartIdx) {
          rootOut.push(ptOut);
          rootIn.push(ptIn);
        }
        if (i >= tipStartIdx) {
          tipOut.push(ptOut);
          tipIn.push(ptIn);
        }
        if (i === nPts) {
          lastTipX = bx;
          lastTipY = by;
        }
      }
      spiralOuterPoly.setAttribute('d', 'M ' + rootOut.join(' L ') + ' L ' + rootIn.reverse().join(' L ') + ' Z');
      spiralTipPoly.setAttribute('d', 'M ' + tipOut.join(' L ') + ' L ' + tipIn.reverse().join(' L ') + ' Z');
      tipGlow.setAttribute('cx', lastTipX.toFixed(1));
      tipGlow.setAttribute('cy', lastTipY.toFixed(1));
      tipGlow.setAttribute('opacity', (0.12 + 0.12 * Math.abs(Math.sin(tipPhase))).toFixed(3));
    };
  }

  // Build all 4 acoustic red/blue physics plates
  const updaters = [
    buildComputing(),
    buildTransmission(),
    buildFocusing(),
    buildDamping()
  ];

  let simTime = 0;
  updaters.forEach(fn => fn(simTime));

  // Motion controller: plays smoothly by default, updates .motion-label without destroying inline <svg>
  const motionButton = document.getElementById('motion');
  const motionLabel = motionButton ? motionButton.querySelector('.motion-label') : null;
  let userPaused = false;
  let rafId = null;
  let lastTs = null;

  function shouldFreeze() {
    return userPaused || document.hidden || Boolean(document.querySelector('dialog[open]'));
  }

  function tick(ts) {
    if (shouldFreeze()) {
      rafId = null;
      lastTs = null;
      return;
    }
    if (lastTs !== null) {
      simTime += Math.min(0.05, (ts - lastTs) / 1000);
      updaters.forEach(fn => fn(simTime));
    }
    lastTs = ts;
    rafId = requestAnimationFrame(tick);
  }

  function updateMotion() {
    if (motionButton) {
      if (motionLabel) {
        motionLabel.textContent = userPaused ? 'Play animations' : 'Pause animations';
      } else {
        motionButton.textContent = userPaused ? 'Play animations' : 'Pause animations';
      }
      motionButton.classList.toggle('paused', userPaused);
      motionButton.setAttribute('aria-pressed', String(userPaused));
    }
    if (shouldFreeze()) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
        lastTs = null;
      }
    } else if (rafId === null) {
      rafId = requestAnimationFrame(tick);
    }
  }

  if (motionButton) {
    motionButton.addEventListener('click', () => {
      userPaused = !userPaused;
      updateMotion();
    });
  }
  document.addEventListener('visibilitychange', updateMotion);

  // Evidence dialogs
  document.querySelectorAll('[data-figure]').forEach(button => {
    const dialog = document.getElementById(button.dataset.figure);
    if (!dialog) return;

    button.addEventListener('click', () => {
      dialog.showModal();
      dialog.scrollTop = 0;
      updateMotion();
    });
    dialog.addEventListener('close', updateMotion);
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      ) {
        dialog.close();
      }
    });
  });

  updateMotion();

})();
