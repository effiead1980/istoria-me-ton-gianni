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

  // one illustrated scene per chapter, matched to its historical content
  const ART_BY_NUMBER={'1':'ch01','2':'ch02','13':'ch13','14':'ch14','15':'ch15','16':'ch16'};
  const ART_BY_TITLE=[
    [/Αγία Σοφία/,'ch15'],
    [/στάση του [νΝ]ίκα|Δήμοι/,'ch14'],
    [/Ιουστινιανός/,'ch13'],
    [/Ρωμαίοι κυβερνούν/,'ch01'],
    [/πολιτισμό/,'ch02'],
    [/σύνορα|βυζαντινό κράτος/,'ch16']
  ];
  function artFor(number,title){
    const byTitle=ART_BY_TITLE.find(([re])=>re.test(title));
    return ART_BY_NUMBER[number]||(byTitle?byTitle[1]:'');
  }

  function tag(){
    document.querySelectorAll('.chapter-card').forEach(card=>{
      const number=(card.querySelector('.chapter-number')||{}).textContent||'';
      const title=(card.querySelector('h3')||{}).textContent||'';
      const art=artFor(number.trim(),title);
      if(art)card.dataset.art=art;else delete card.dataset.art;
      // swap the scene for the matching uploaded picture, as a real <img>
      let img=card.querySelector('img.chapter-art');
      if(art){
        const src='illustrations/'+art+'.png';
        if(!img){
          img=document.createElement('img');
          img.className='chapter-art';
          img.alt='';
          img.decoding='async';
          card.prepend(img);
        }
        if(img.getAttribute('src')!==src)img.src=src;
      }else if(img){img.remove();}
    });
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
