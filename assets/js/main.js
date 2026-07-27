const lines = [
    { t:"# MIDC Lab presents", cls:"cm" },
    { t:"", br:true },
    { t:"import numpy, pandas, sklearn", cls:"c1" },
    { t:"import tensorflow as tf", cls:"c1" },
    { t:"", br:true },
    { t:"course = {", cls:"" },
    { t:'    "title": "Python for AI/ML",', cls:"c2" },
    { t:'    "duration": "5 Days",', cls:"c2" },
    { t:'    "mode": "Online",', cls:"c2" },
    { t:'    "students": "BTECH placement prep"', cls:"c2" },
    { t:"}", cls:"" },
    { t:"", br:true },
    { t:"def register():", cls:"c1" },
    { t:'    return "See you there"', cls:"c3" },
    { t:"", br:true },
    { t:"register()", cls:"" },
  ];
  const el = document.getElementById('termBody');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function renderStatic(){
    el.innerHTML = lines.map(l => l.br ? '<br>' : `<div class="${l.cls||''}">${l.t}</div>`).join('') + '<span class="cursor"></span>';
  }
  async function typeOut(){
    for(const line of lines){
      if(line.br){ el.innerHTML += '<br>'; continue; }
      const div = document.createElement('div');
      div.className = line.cls || '';
      el.appendChild(div);
      for(let i=0;i<line.t.length;i++){
        div.textContent += line.t[i];
        await new Promise(r => setTimeout(r, 10));
      }
      await new Promise(r => setTimeout(r, 55));
    }
    const cur = document.createElement('span');
    cur.className = 'cursor';
    el.appendChild(cur);
  }
  if(reduceMotion){ renderStatic(); } else { typeOut(); }

  const tickerItems = [
    "5-Day Crash Course on <b>Python for AI/ML</b>",
    "22-26 Oct 2026",
    "100% Online",
    "No experience needed",
    "Placement-friendly Python practice"
  ];
  const track = document.getElementById('tickerTrack');
  const seq = tickerItems.map(t => `<span>${t}</span>`).join('');
  track.innerHTML = seq + seq;

  const revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && !reduceMotion){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold:.15 });
    revealEls.forEach(item => io.observe(item));
  } else {
    revealEls.forEach(item => item.classList.add('in'));
  }

  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', ()=>{
    header.classList.toggle('scrolled', window.scrollY > 20);
  });
