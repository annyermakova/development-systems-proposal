(function(){"use strict"; var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches; var toast=document.getElementById("toast"),tt; function say(t){toast.textContent=t;toast.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove("on"),2400);}
  /* вкладки брендбука */
  var tabs = [].slice.call(document.querySelectorAll(".tab"));
  function pick(t){
    tabs.forEach(function(x){ var on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute("aria-controls")).hidden = !on; });
  }
  tabs.forEach(function(t, i){
    t.addEventListener("click", function(){ pick(t); var bar = t.parentNode; bar.scrollTo({ left: t.offsetLeft - (bar.clientWidth - t.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" }); });
    t.addEventListener("keydown", function(e){
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d){ var n = tabs[(i + d + tabs.length) % tabs.length]; pick(n); n.focus(); }
    });
  });

  /* цвет: копировать код */
  [].forEach.call(document.querySelectorAll(".sw"), function(b){
    b.addEventListener("click", function(){
      var hex = b.dataset.hex;
      (navigator.clipboard ? navigator.clipboard.writeText(hex) : Promise.reject()).then(function(){ say("Скопировано: " + hex); }, function(){ say(hex); });
    });
  });

  /* скачать: настоящие файлы-примеры */
  var FILES = {
    logo: ["logo-primer.svg", "image/svg+xml",
      '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="160" viewBox="0 0 480 160"><rect width="480" height="160" rx="24" fill="#2A2D38"/><circle cx="80" cy="80" r="32" fill="#E22B3C"/><text x="132" y="96" font-family="Arial, sans-serif" font-size="44" font-weight="800" fill="#FFFFFF">DS</text></svg>'],
    colors: ["palitra-primer.txt", "text/plain", "Development Systems\nБирюзовый  #2AAFBE\n«Кровавый» #E22B3C\nГрафитовый #2A2D38\nСнежный    #FFFFFF\n"],
    banner: ["banner-1080-primer.svg", "image/svg+xml",
      '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080"><rect width="1080" height="1080" fill="#FFFFFF"/><rect x="80" y="80" width="920" height="920" rx="48" fill="#2AAFBE"/><text x="140" y="560" font-family="Arial, sans-serif" font-size="96" font-weight="800" fill="#fff">Новая акция</text><rect x="140" y="620" width="300" height="72" rx="16" fill="#FFFFFF"/><text x="170" y="668" font-family="Arial, sans-serif" font-size="32" font-weight="700" fill="#2A2D38">Подробнее</text></svg>']
  };
  [].forEach.call(document.querySelectorAll(".file"), function(b){
    b.addEventListener("click", function(){
      var f = FILES[b.dataset.dl], url = URL.createObjectURL(new Blob([f[2]], { type:f[1] + ";charset=utf-8" }));
      var a = document.createElement("a"); a.href = url; a.download = f[0]; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function(){ URL.revokeObjectURL(url); }, 1000);
      say("Скачан " + f[0]);
    });
  });

  /* Последовательность показывает путь запроса через базу бренда к макету. */
  var chat = document.getElementById("chat"), flow = document.querySelector(".flow");
  var msgs = Array.from(chat.querySelectorAll(".msg")), nodes = Array.from(flow.querySelectorAll(".node")), links = Array.from(flow.querySelectorAll(".link")), timers = [], flowVisible = false, flowTimer;
  function activate(index) {
    nodes.forEach(function(n, i){ n.classList.toggle("is-active", i === index); });
    links.forEach(function(n, i){ n.classList.toggle("is-active", i < index); });
    flow.dataset.step = index;
  }
  function later(fn, ms){ timers.push(setTimeout(fn, reduce ? 0 : ms)); }
  function play(){
    timers.forEach(clearTimeout); timers = [];
    flow.classList.remove("is-running");
    msgs.forEach(function(m){ m.classList.remove("show"); });
    activate(-1);
    if (reduce) { msgs.forEach(function(m){m.classList.add("show");}); activate(2); return; }
    flow.classList.add("is-running");
    msgs.forEach(function(m, i){ later(function(){ m.classList.add("show"); if(!flowVisible) activate(i === 0 || i === 5 ? 0 : i < 3 ? 1 : 2); }, 300 + i * 1500); });
    later(function(){if(!flowVisible){flow.classList.remove("is-running");activate(2);}}, 9700);
  }
  document.getElementById("again").addEventListener("click", play);
  if ("IntersectionObserver" in window && !reduce) {
    var flowObserver = new IntersectionObserver(function(entries){
      flowVisible = entries[0].isIntersecting;
      clearTimeout(flowTimer);
      if (!flowVisible) { flow.classList.remove("is-running"); return; }
      flow.classList.add("is-running");
      var step = 0;
      function tick(){ activate(step); step = (step + 1) % 3; flowTimer = setTimeout(tick, 1500); }
      tick();
    },{threshold:.25});
    flowObserver.observe(flow);
  }

  var played = false;
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function(es){ if(es.some(function(e){return e.isIntersecting;}) && !played){ played=true;play();observer.disconnect(); } }, {threshold:.12});
    observer.observe(chat);
  } else { play(); }
  document.querySelectorAll(".bk__tabs .tab").forEach(function(t){ t.addEventListener("keydown",function(e){if(e.key === "ArrowLeft" || e.key === "ArrowRight")e.preventDefault();});});
})();
