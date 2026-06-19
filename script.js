/**
 * 个人网站 — 暖阳橙黄主题
 * 交互动效脚本
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. 导航栏滚动效果
  // ==========================================
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateNavbar() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // 高亮当前板块对应的导航项
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar(); // 初始调用

  // ==========================================
  // 2. 打字机效果
  // ==========================================
  const typingText = document.getElementById('typingText');
  const words = [
    '自媒体创作者',
    '内容策划人',
    '品牌故事讲述者',
    '创意视频制作人',
    '社交媒体运营专家'
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      typingText.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 50;
    } else {
      typingText.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 120;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      // 打完一个词，停顿后删除
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      // 删完一个词，切换到下一个
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 400;
    }

    setTimeout(type, typeSpeed);
  }

  setTimeout(type, 1000);

  // ==========================================
  // 3. 数字滚动动画 (CountUp)
  // ==========================================
  const statNumbers = document.querySelectorAll('.stat-number');

  function animateNumber(el) {
    const target = parseInt(el.getAttribute('data-target'));
    if (!target || el.dataset.animated) return;

    el.dataset.animated = 'true';
    const duration = 2000;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(eased * target);
      el.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(update);
  }

  // ==========================================
  // 4. 滚动动画 (Intersection Observer)
  // ==========================================
  const fadeElements = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // 如果是统计数字，触发计数动画
        const nums = entry.target.querySelectorAll('.stat-number');
        nums.forEach(n => animateNumber(n));
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  fadeElements.forEach(el => observer.observe(el));

  // 单独监听 about-stats 里的数字（它们可能在 fade-in 元素内部）
  const aboutStats = document.querySelector('.about-stats');
  if (aboutStats) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          document.querySelectorAll('.stat-number').forEach(n => animateNumber(n));
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statsObserver.observe(aboutStats);
  }

  // ==========================================
  // 5. 作品筛选
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // 更新按钮状态
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      // 筛选项目
      portfolioItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.classList.remove('hidden');
          // 重新触发动画
          item.classList.remove('visible');
          requestAnimationFrame(() => {
            item.classList.add('visible');
          });
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // ==========================================
  // 6. 移动端汉堡菜单
  // ==========================================
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinksContainer.classList.toggle('active');
  });

  // 点击导航链接后关闭菜单
  navLinksContainer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinksContainer.classList.remove('active');
    });
  });

  // ==========================================
  // 7. 联系表单处理
  // ==========================================
  const contactForm = document.getElementById('contactForm');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) return;

    // 简单模拟提交
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalHTML = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 发送中...';
    submitBtn.disabled = true;

    setTimeout(() => {
      // 显示成功信息
      contactForm.innerHTML = `
        <div class="form-success">
          <i class="fas fa-check-circle" style="font-size: 40px; display: block; margin-bottom: 12px;"></i>
          <p style="font-size: 18px; margin-bottom: 4px;">消息已发送！☀️</p>
          <p style="font-size: 14px; opacity: 0.8;">感谢你的来信，我会尽快回复～</p>
        </div>
      `;
    }, 1500);
  });

  // ==========================================
  // 8. 品牌滚动条 — 鼠标悬停暂停
  // ==========================================
  const brandsTrack = document.querySelector('.brands-track');
  if (brandsTrack) {
    brandsTrack.addEventListener('mouseenter', () => {
      brandsTrack.style.animationPlayState = 'paused';
    });
    brandsTrack.addEventListener('mouseleave', () => {
      brandsTrack.style.animationPlayState = 'running';
    });
  }

  // ==========================================
  // 9. 平滑滚动（polyfill 不支持 scroll-behavior 的浏览器）
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});
