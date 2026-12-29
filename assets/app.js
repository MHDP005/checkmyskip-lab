
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function(el){ el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function(el){ io.observe(el); });
  }

  // Videos: respect reduced motion by pausing and showing controls.
  document.querySelectorAll('video.clip').forEach(function(v){
    v.muted = true;
    if (reduce) { v.removeAttribute('autoplay'); v.pause(); v.controls = true; }
    else { var p = v.play(); if (p && p.catch) p.catch(function(){ v.controls = true; }); }
  });

  var quiz = [
    { icon: '🧱', name: 'Bricks, hardcore and soil', verdict: 'yes', label: 'Yes, within limits', why: 'Hardcore and soil are on the accepted lists. DIY waste: one car boot load (six sacks) per trip, per month.' },
    { icon: '🪵', name: 'Wood and plasterboard', verdict: 'yes', label: 'Yes, within limits', why: 'Wood and plasterboard are on the accepted lists, within the DIY limit of one car boot load per trip, per month.' },
    { icon: '🧶', name: 'Loft insulation or Celotex', verdict: 'no', label: 'No, never accepted', why: 'Insulation, including Celotex and loft insulation, is never accepted at Stafferton Way.' },
    { icon: '🪟', name: 'uPVC window frames', verdict: 'no', label: 'No, never accepted', why: 'uPVC window and door frames are never accepted. You will need a skip, a skip bag or a licensed clearance firm.' },
    { icon: '🛞', name: 'Car tyres', verdict: 'no', label: 'No, never accepted', why: 'Car tyres are on the never accepted list at Stafferton Way.' },
    { icon: '🛋️', name: 'A sofa or armchair', verdict: 'limit', label: 'Bulky item collection', why: 'For a few bulky items, the council large item collection may be enough: from £50 for one item to £80 for five.' },
    { icon: '🧊', name: 'A fridge or freezer', verdict: 'limit', label: '£55 collection', why: 'The council large item collection costs £55 per fridge or freezer.' },
    { icon: '🚐', name: 'Arriving in a van', verdict: 'limit', label: 'Van permit needed', why: 'You need a van permit for every visit, and there is a 2.1m height barrier. Some vans are not accepted at all.' }
  ];
  var grid = document.getElementById('quiz-grid');
  var score = document.getElementById('quiz-score');
  var seen = {};
  quiz.forEach(function(q, i){
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'flip';
    b.setAttribute('aria-pressed', 'false');
    b.innerHTML = '<span class="flip-inner">' +
      '<span class="flip-face flip-front"><span class="emoji" aria-hidden="true">' + q.icon + '</span><strong>' + q.name + '</strong><small>Tap to flip</small></span>' +
      '<span class="flip-face flip-back ' + q.verdict + '" aria-hidden="true"><b>' + q.label + '</b>' + q.why + '</span></span>';
    b.setAttribute('aria-label', q.name + '. Tap to reveal the answer.');
    b.addEventListener('click', function(){
      var on = b.classList.toggle('flipped');
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('aria-label', on ? q.name + ': ' + q.label + '. ' + q.why : q.name + '. Tap to reveal the answer.');
      if (on) seen[i] = true;
      var n = Object.keys(seen).length;
      score.textContent = n === quiz.length ? 'All ' + quiz.length + ' cards flipped. Nice one!' : n + ' of ' + quiz.length + ' cards flipped';
    });
    grid.appendChild(b);
  });
})();
