const modal = document.getElementById("modal");
const yesBtn = document.getElementById("yesBtn");
const hellYesBtn = document.getElementById("hellYesBtn");
const closeBtn = document.getElementById("closeBtn");

function openModal(){
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  confettiBurst();
}

function closeModal(){
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

yesBtn.addEventListener("click", openModal);
hellYesBtn.addEventListener("click", openModal);
closeBtn.addEventListener("click", closeModal);

// Tiny confetti (no libraries)
function confettiBurst(){
  const count = 80;
  for(let i=0;i<count;i++){
    const p = document.createElement("div");
    p.style.position = "fixed";
    p.style.left = (window.innerWidth/2) + "px";
    p.style.top = (window.innerHeight/2) + "px";
    p.style.width = "8px";
    p.style.height = "8px";
    p.style.borderRadius = "2px";
    p.style.background = `hsl(${Math.random()*360}, 90%, 65%)`;
    p.style.zIndex = "9999";
    document.body.appendChild(p);

    const angle = Math.random()*Math.PI*2;
    const speed = 4 + Math.random()*6;
    let vx = Math.cos(angle)*speed;
    let vy = Math.sin(angle)*speed - 6;
    let x = window.innerWidth/2;
    let y = window.innerHeight/2;
    let life = 0;

    const tick = () => {
      life++;
      vx *= 0.99;
      vy += 0.25;
      x += vx;
      y += vy;
      p.style.transform = `translate(${x - window.innerWidth/2}px, ${y - window.innerHeight/2}px) rotate(${life*8}deg)`;
      p.style.opacity = String(1 - life/90);

      if(life < 90) requestAnimationFrame(tick);
      else p.remove();
    };
    requestAnimationFrame(tick);
  }
}
