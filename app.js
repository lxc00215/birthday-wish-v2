// 初始化粒子背景
particlesJS("particles-js", {
    particles: {
      number: { value: 60, density: { enable: true, value_area: 800 } },
      color: { value: "#ffffff" },
      shape: { type: "circle" },
      opacity: { value: 0.1, random: true, anim: { enable: false } },
      size: { value: 2, random: true, anim: { enable: false } },
      line_linked: { enable: false },
      move: {
        enable: true,
        speed: 1,
        direction: "top",
        random: true,
        straight: false,
        out_mode: "out",
        bounce: false,
      }
    },
    interactivity: {
      detect_on: "canvas",
      events: { onhover: { enable: false }, onclick: { enable: false }, resize: true }
    },
    retina_detect: true
  });
  
  // 模态框逻辑
  const modal = document.getElementById("wishModal");
  
  function showModal() {
    modal.classList.add("active");
  }
  
  function closeModal() {
    modal.classList.remove("active");
  }
  
  // 惊喜点击逻辑
  function toggleSurprise() {
    // 增加星星数量和速度
    const config = window.pJSDom[0].pJS.particles;
    config.number.value = 200;
    config.move.speed = 15;
    config.color.value = "#ff78b2";
    window.pJSDom[0].pJS.fn.particlesRefresh();
    
    // 3秒后恢复
    setTimeout(() => {
        config.number.value = 60;
        config.move.speed = 1;
        config.color.value = "#ffffff";
        window.pJSDom[0].pJS.fn.particlesRefresh();
    }, 3000);
    
    // 简单音效提示（如有音频文件可扩展）
    console.log("Surprise activated! 🦞");
  }
  
  // 窗口关闭点击监听
  window.onclick = function(event) {
    if (event.target == modal) {
      closeModal();
    }
  }
