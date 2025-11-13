window.onload = function () {
  const text = "Hermes OS";
  const target = document.getElementById("hermestext");
  const colors = ["#FFD700", "#FFA500", "#FFD700", "#FFA500", "#FFD700"];
  let i = 0;
  let charIndex = 0;
  let glowCount = 0;

  target.innerHTML = ""; // Clear existing text first
  const prefix = "Welcome to ";
  // Use the site's normal font (not cursive)
  target.style.fontStyle = "normal";
  target.style.fontFamily = "Poppins, system-ui, sans-serif";
  // show the static prefix before the animated name
  target.textContent = prefix;

  // create a persistent pen element so it appears from the first letter
  const pen = document.createElement('span');
  pen.textContent = '🖊️';
  pen.style.display = 'inline-block';
  pen.style.position = 'relative';
  pen.style.top = '-8px';
  pen.style.marginLeft = '6px';
  pen.style.color = '#0066ff';
  pen.style.animation = 'writePen 0.2s ease-in-out';

  function appendLetter(ch) {
    const span = document.createElement('span');
    span.className = 'avenger-letter pop-down';
    span.style.display = 'inline-block';
    span.textContent = ch;
    target.appendChild(span);
    // move pen to the end
    if (!pen.parentNode) target.appendChild(pen);
    else target.appendChild(pen);
  }

  function typeText() {
    if (charIndex < text.length) {
      const ch = text.charAt(charIndex);
      appendLetter(ch);
      charIndex++;
      setTimeout(typeText, 200); // slower typing speed
    } else {
      // remove the pen after finishing typing
      if (pen && pen.parentNode) pen.parentNode.removeChild(pen);
      triggerImpact();
    }
  }

  function triggerImpact() {
    const letters = target.querySelectorAll('.avenger-letter');
    letters.forEach((el, idx) => {
      setTimeout(() => {
        el.classList.add('avenger-impact');
      }, idx * 90);
    });

    // flash overlay
    const flash = document.createElement('div');
    flash.className = 'impact-flash';
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 1100);
    // after impact, replace animated spans with plain text so it stays visible
    setTimeout(() => {
      // set plain text content (no spans) to guarantee permanence
      target.textContent = prefix + text;
      // add the badge-active class so the gold border appears AFTER impact
      target.classList.add('badge-active');
      // ensure there are no leftover styles
      target.style.textShadow = 'none';
      target.style.opacity = '1';
      // start subtle glow (uses .glow which is already small)
      startColorCycle();
    }, 900);
  }

  function startColorCycle() {
    const cycleInterval = setInterval(() => {
      target.style.color = colors[i];
      target.classList.toggle("glow");
      i = (i + 1) % colors.length;
      glowCount++;
      
      // Keep glowing forever, never restart typing
    }, 800); // Slower glow animation
  }

  typeText();
};