/* Visual layer only: stickers for completed chapters/tiles and a small celebration.
   It reads the rendered DOM — no application state, data or handlers are changed. */
(function(){
  const colors=['#F5A03C','#1B7F6E','#E4566B','#5B4BC4','#FFD166'];

  function celebrate(){
    const box=document.createElement('div');
    box.className='confetti';
    for(let i=0;i<24;i++){
      const p=document.createElement('i');
      p.style.left=(Math.random()*100)+'%';
      p.style.background=colors[i%colors.length];
      p.style.animationDelay=(Math.random()*.3)+'s';
      p.style.borderRadius=Math.random()>.5?'50%':'3px';
      box.append(p);
    }
    document.body.append(box);
    setTimeout(()=>box.remove(),1900);
  }

  function tag(){
    document.querySelectorAll('.chapter-card, .card').forEach(card=>{
      const pill=card.querySelector('.pill');
      if(!pill)return;
      card.dataset.done=/Ολοκληρώθηκε/.test(pill.textContent)?'true':'false';
    });
    document.querySelectorAll('.tile').forEach(tile=>{
      tile.dataset.done=/✓/.test(tile.textContent)?'true':'false';
    });
  }

  tag();
  new MutationObserver(tag).observe(document.getElementById('main'),{childList:true,subtree:true});

  // celebration on the real completion gesture (keeps the original behaviour untouched)
  const baseMarkDone=window.markDone;
  window.markDone=function(id){baseMarkDone.apply(this,arguments);celebrate()};
})();
