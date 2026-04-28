// About section — animated terminal JSON

(function() {
  function initTerminal() {
    const body = document.getElementById('terminal-body');
    if (!body || typeof CLARENS === 'undefined') return;

    const data = CLARENS.terminal;
    const lines = [
      { key: '',        val: '{',            type: 'brace' },
      { key: '  "nom"', val: data.nom,       type: 'str' },
      { key: '  "role"', val: data.role,     type: 'str' },
      { key: '  "location"', val: data.location, type: 'str' },
      { key: '  "universite"', val: data.universite, type: 'str' },
      { key: '  "entreprise"', val: data.entreprise, type: 'str' },
      { key: '  "tools"', val: data.tools,   type: 'arr' },
      { key: '  "passion"', val: data.passion, type: 'str' },
      { key: '  "disponible"', val: data.disponible, type: 'bool' },
      { key: '',        val: '}',            type: 'brace' },
    ];

    let lineIdx = 0;

    function addLine() {
      if (lineIdx >= lines.length) return;
      const line = lines[lineIdx];
      const el = document.createElement('div');
      el.className = 't-line';
      el.style.opacity = '0';
      el.style.transform = 'translateX(-8px)';
      el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

      if (line.type === 'brace') {
        el.innerHTML = `<span class="t-brace">${line.val}</span>`;
      } else {
        const comma = lineIdx < lines.length - 2 ? '<span class="t-brace">,</span>' : '';
        el.innerHTML = `
          <span class="t-key">${line.key}</span>
          <span class="t-colon">: </span>
          <span class="t-${line.type}">${line.val}</span>${comma}
        `;
      }

      body.appendChild(el);

      requestAnimationFrame(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateX(0)';
      });

      lineIdx++;
      if (lineIdx < lines.length) {
        setTimeout(addLine, 140);
      }
    }

    // Start when terminal is in viewport
    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
          observer.disconnect();
          setTimeout(addLine, 400);
        }
      }, { threshold: 0.3 });
      observer.observe(body);
    } else {
      setTimeout(addLine, 1000);
    }
  }

  document.addEventListener('DOMContentLoaded', initTerminal);
})();
