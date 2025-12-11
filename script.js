
// script.js - vanilla JS implementation
// Uses the global REASONS array from reasons.js
(function(){
  const reasons = window.REASONS || [];
  let idx = 0;

  const stack = document.getElementById('card-stack');
  const btn = document.getElementById('sorryBtn');
  const input = document.getElementById('apologyInput');

  function createCard(reason){
    const card = document.createElement('div');
    card.className = 'card card-reason enter';
    const title = document.createElement('div');
    title.className = 'title';
    title.textContent = 'A Little Foxy Apology';
    const text = document.createElement('div');
    text.className = 'reason-text';
    text.textContent = reason.text || reason;
    card.appendChild(title);
    card.appendChild(text);
    return card;
  }

  function showCurrent(){
    // Clear stack and show only current card
    stack.innerHTML = '';
    const r = reasons[idx] || { text: 'No reasons yet. Edit reasons.js to add more.'};
    const card = createCard(r);
    stack.appendChild(card);
    // ensure button enabled
    btn.disabled = false;
    if(input) input.value = '';
    if(input) input.removeAttribute('aria-invalid');
  }

  btn.addEventListener('click', function(){
    // require the user to type the apology phrase before advancing
    const val = (input && input.value || '').trim().toLowerCase();
    const valid = val === 'i am sorry' || val === "i'm sorry";
    if(!valid){
      if(input){
        input.setAttribute('aria-invalid', 'true');
        input.style.borderColor = '#dc3545';
        input.style.boxShadow = '0 0 0 .2rem rgba(220,53,69,.15)';
        // quick visual feedback, then clear styling
        setTimeout(function(){
          if(input){ input.removeAttribute('aria-invalid'); input.style.borderColor = ''; input.style.boxShadow = ''; }
        }, 700);
      }
      return;
    }

    // disable button until next animation completes to prevent double clicks
    btn.disabled = true;
    // animate out current card (scale down)
    const current = stack.querySelector('.card-reason');
    if(current){
      current.style.transform = 'scale(.96) translateY(8px)';
      current.style.opacity = '0.0';
    }
    setTimeout(function(){
      idx = idx + 1;
      if(idx >= reasons.length) idx = 0; // wrap-around
      showCurrent();
    }, 300);
  });

  // allow pressing Enter in the input to submit
  if(input){
    input.addEventListener('keydown', function(e){
      if(e.key === 'Enter'){
        e.preventDefault();
        btn.click();
      }
    });
  }

  // Initial render
  showCurrent();

  // Draggable fox
  (function(){
    const fox = document.getElementById('fox');
    let dragging = false, startX=0, startY=0, ox=0, oy=0;
    fox.style.left = fox.style.left || '';
    fox.style.top = fox.style.top || '';
    fox.addEventListener('pointerdown', function(e){
      dragging = true;
      fox.setPointerCapture(e.pointerId);
      startX = e.clientX; startY = e.clientY;
      const rect = fox.getBoundingClientRect();
      ox = rect.left; oy = rect.top;
      fox.style.transition = 'none';
    });
    window.addEventListener('pointermove', function(e){
      if(!dragging) return;
      const nx = ox + (e.clientX - startX);
      const ny = oy + (e.clientY - startY);
      fox.style.left = nx + 'px';
      fox.style.top = ny + 'px';
    });
    window.addEventListener('pointerup', function(e){
      if(!dragging) return;
      dragging = false;
      fox.style.transition = '';
      try{ fox.releasePointerCapture && fox.releasePointerCapture(e.pointerId); }catch(err){}
    });
  })();

})();
