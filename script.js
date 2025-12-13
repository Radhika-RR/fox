// script.js - vanilla JS implementation
// Uses the global REASONS array from reasons.js
(function(){
  const reasons = window.REASONS || [];
  let idx = 0;

  const stack = document.getElementById('card-stack');
  const btn = document.getElementById('sorryBtn');

  function createCard(reason){
    const card = document.createElement('div');
    card.className = 'card card-reason enter';

    // ONLY text, NO title
    const text = document.createElement('div');
    text.className = 'reason-text';
    text.textContent = reason.text || reason;

    card.appendChild(text);
    return card;
  }

  function showCurrent(){
    stack.innerHTML = '';
    const r = reasons[idx] || { text: 'No reasons yet. Edit reasons.js to add more.' };
    const card = createCard(r);
    stack.appendChild(card);
    btn.disabled = false;
  }

  btn.addEventListener('click', function(){
    btn.disabled = true;
    const current = stack.querySelector('.card-reason');
    if(current){
      current.style.transform = 'scale(.96) translateY(8px)';
      current.style.opacity = '0';
    }

    setTimeout(function(){
      idx++;
      if(idx >= reasons.length) idx = 0;
      showCurrent();
    }, 300);
  });

  showCurrent();

  // 🦊 Draggable fox
  (function(){
    const fox = document.getElementById('fox');
    let dragging = false, startX=0, startY=0, ox=0, oy=0;

    fox.addEventListener('pointerdown', function(e){
      dragging = true;
      fox.setPointerCapture(e.pointerId);
      startX = e.clientX;
      startY = e.clientY;
      const rect = fox.getBoundingClientRect();
      ox = rect.left;
      oy = rect.top;
      fox.style.transition = 'none';
    });

    window.addEventListener('pointermove', function(e){
      if(!dragging) return;
      fox.style.left = ox + (e.clientX - startX) + 'px';
      fox.style.top = oy + (e.clientY - startY) + 'px';
    });

    window.addEventListener('pointerup', function(e){
      if(!dragging) return;
      dragging = false;
      fox.style.transition = '';
      try{
        fox.releasePointerCapture(e.pointerId);
      }catch(err){}
    });
  })();

})();
