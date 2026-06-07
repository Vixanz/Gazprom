/* === Орбита · Skill Graph (D3) === */
window.SkillGraph = (function () {
  // === Цветовая шкала по уровню (0-5) ===
  const levelColors = [
    '#E3E8F1', // 0 — нет
    '#B9C4D6', // 1
    '#7E94B6', // 2
    '#4D6F9C', // 3
    '#1F538B', // 4
    '#00B8D9', // 5 — мастер
  ];

  function svgNS() { return 'http://www.w3.org/2000/svg'; }

  function build(container, opts = {}) {
    const m = window.MOCK;
    const skills = m.skills;
    const links = m.skillLinks;
    const targetRole = opts.targetRole || m.user.targetRole;
    const target = m.targetRoles[targetRole];

    const w = container.clientWidth || 700;
    const h = 460;
    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) / 2 - 70;

    container.innerHTML = '';

    const svg = d3.select(container).append('svg')
      .attr('class', 'graph-svg')
      .attr('viewBox', `0 0 ${w} ${h}`);

    // === Defs: glow, gradient ===
    const defs = svg.append('defs');
    defs.append('radialGradient')
      .attr('id', 'centerGrad')
      .selectAll('stop')
      .data([
        { offset: 0, color: '#0055A4' },
        { offset: 100, color: '#003D7A' },
      ]).enter().append('stop')
      .attr('offset', d => d.offset + '%')
      .attr('stop-color', d => d.color);

    const filter = defs.append('filter').attr('id', 'glow');
    filter.append('feGaussianBlur').attr('stdDeviation', 3).attr('result', 'coloredBlur');
    const merge = filter.append('feMerge');
    merge.append('feMergeNode').attr('in', 'coloredBlur');
    merge.append('feMergeNode').attr('in', 'SourceGraphic');

    // === Положения узлов: круг вокруг центра ===
    const nodes = skills.map((s, i) => {
      const angle = (Math.PI * 2 * i) / skills.length - Math.PI / 2;
      return {
        ...s,
        x: cx + Math.cos(angle) * radius,
        y: cy + Math.sin(angle) * radius,
        targetLevel: target.requirements[s.id] || s.level,
      };
    });
    nodes.forEach(n => { n.gap = n.targetLevel - n.level; });

    // === Связи ===
    const linkData = links.map(l => {
      const src = nodes.find(n => n.id === l.source);
      const tgt = nodes.find(n => n.id === l.target);
      return { src, tgt, weight: l.weight };
    });
    // Связи от центра к каждому узлу (тонкие)
    nodes.forEach(n => {
      linkData.push({
        src: { x: cx, y: cy },
        tgt: n,
        weight: 0.2,
        isCenter: true,
      });
    });

    const linkSel = svg.append('g').attr('class', 'links').selectAll('line')
      .data(linkData).enter().append('line')
      .attr('class', 'graph-link')
      .attr('x1', d => d.src.x).attr('y1', d => d.src.y)
      .attr('x2', d => d.tgt.x).attr('y2', d => d.tgt.y)
      .attr('stroke-width', d => d.isCenter ? 1 : d.weight * 3)
      .attr('stroke-dasharray', d => d.isCenter ? '3 4' : null)
      .attr('opacity', d => d.isCenter ? 0.3 : 0.7);

    // === Центральный узел: сотрудник ===
    const center = svg.append('g')
      .attr('class', 'graph-node graph-node--center')
      .attr('transform', `translate(${cx},${cy})`);
    center.append('circle')
      .attr('r', 0).attr('fill', 'url(#centerGrad)')
      .attr('stroke', '#fff').attr('stroke-width', 4)
      .transition().duration(600).ease(d3.easeCubicOut)
      .attr('r', 44);
    center.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', -4)
      .attr('font-size', 11)
      .attr('opacity', 0.8)
      .text('Я');
    center.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', 14)
      .attr('font-size', 16)
      .attr('font-weight', 700)
      .text(m.user.initials);

    // === Узлы скиллов ===
    const nodeSel = svg.append('g').attr('class', 'nodes').selectAll('.graph-node--skill')
      .data(nodes).enter().append('g')
      .attr('class', d => 'graph-node graph-node--skill' + (d.gap > 0 ? ' graph-node--gap' : ''))
      .attr('transform', d => `translate(${d.x},${d.y})`);

    // Кольцо "цели" (контур)
    nodeSel.append('circle')
      .attr('r', 0)
      .attr('fill', 'none')
      .attr('stroke', d => d.gap > 0 ? '#D14343' : '#1B9F6A')
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', d => d.gap > 0 ? '4 4' : '0 0')
      .attr('opacity', d => d.gap > 0 ? 0.8 : 0.6)
      .transition().duration(600).delay((d, i) => 200 + i * 50).ease(d3.easeCubicOut)
      .attr('r', d => 32);

    // Основной круг
    nodeSel.append('circle')
      .attr('r', 0)
      .attr('fill', d => levelColors[d.level])
      .attr('stroke', 'white')
      .attr('stroke-width', 3)
      .transition().duration(500).delay((d, i) => 200 + i * 50).ease(d3.easeCubicOut)
      .attr('r', d => 22 + d.level * 1.5);

    // Уровень
    nodeSel.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', 4)
      .attr('font-size', 12)
      .attr('font-weight', 700)
      .attr('fill', d => d.level >= 3 ? 'white' : '#0F1E33')
      .attr('opacity', 0)
      .text(d => d.level)
      .transition().delay((d, i) => 500 + i * 50).duration(300)
      .attr('opacity', 1);

    // Лейбл
    nodeSel.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', 50)
      .attr('font-size', 11)
      .attr('font-weight', 600)
      .attr('fill', '#0F1E33')
      .attr('opacity', 0)
      .text(d => d.name)
      .transition().delay((d, i) => 500 + i * 50).duration(300)
      .attr('opacity', 1);

    // Tooltip on hover
    nodeSel.on('mouseenter', function (event, d) {
      d3.select(this).select('circle:nth-child(2)').transition().duration(150)
        .attr('r', 22 + d.level * 1.5 + 4);
    }).on('mouseleave', function (event, d) {
      d3.select(this).select('circle:nth-child(2)').transition().duration(150)
        .attr('r', 22 + d.level * 1.5);
    });

    return {
      el: container,
      update: (newRole) => build(container, { targetRole: newRole }),
    };
  }

  return { build, levelColors };
})();
