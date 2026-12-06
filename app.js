(() => {
  'use strict';

  const STORAGE_KEY = 'portfolio_lang';
  const SUPPORTED_LANGS = ['vi', 'en', 'zh'];

  const I18N = {
    vi: {
      meta: {
        title: 'Nguyễn Tấn Thuận — Graphic Designer & Web Developer'
      },
      mobileMenu: {
        open: 'Mở menu điều hướng',
        close: 'Đóng menu điều hướng'
      },
      nav: {
        home: 'HOME',
        about: 'ABOUT ME',
        experience: 'EXPERIENCE',
        portfolio: 'PORTFOLIO',
        contact: 'CONTACT'
      },
      pill: {
        home: 'Trang chủ',
        about: 'Giới thiệu',
        experience: 'EXPERIENCE',
        portfolio: 'Dự án tiêu biểu',
        contact: 'Liên hệ'
      },
      hero: {
        greeting: 'HI THERE!',
        im: "I'M",
        name: 'NGUYỄN TẤN THUẬN',
        badge: 'GRAPHIC DESIGNER / WEB DEVELOPER',
        bio: 'Sinh viên năm 2, ngành Công nghệ Thông tin (Lớp 25CT111 - MSSV: 125000770).<br>Đến từ thành phố Biên Hòa - Đồng Nai.',
        cta: 'TÌM HIỂU THÊM'
      },
      about: {
        title: 'ABOUT ME',
        headline: 'Tôi là <strong>Nguyễn Tấn Thuận</strong>, Graphic Designer / Web Developer',
        description:
          'Hiện đang theo học ngành Công nghệ Thông tin tại Trường Đại học Lạc Hồng. Mình có nền tảng vững chắc về thiết kế giao diện web và cơ sở dữ liệu, mình luôn làm việc với mong muốn tạo ra những sản phẩm tốt và hài lòng, từ đó mang lại nhiều giá trị thực tiễn.',
        servicesTitle: 'What I Do!',
        services: {
          brand: {
            title: 'PRINT & BRAND DESIGN',
            desc: 'Xây dựng hệ thống nhận diện thương hiệu, logo, bao bì và ấn phẩm biên tập sắc nét, đồng bộ.'
          },
          web: {
            title: 'WEB & UI/UX DESIGN',
            desc: 'Thiết kế giao diện website, landing page và sản phẩm số trực quan, tối ưu tỷ lệ chuyển đổi.'
          },
          frontend: {
            title: 'FRONTEND',
            desc: 'Hiện thực hóa giao diện chuẩn HTML/CSS/JS mượt mà và tối ưu hiệu năng.'
          }
        },
        interestTitle: 'INTEREST',
        interests: {
          coffee: {
            title: 'Coffee and books',
            desc: 'Pour-over mỗi sáng cùng sách thiết kế'
          },
          ui: {
            title: 'UI & Interface',
            desc: 'Khám phá sản phẩm số và micro-interaction'
          },
          sketch: {
            title: 'Sketch out ideas',
            desc: 'Ký họa tay & ghi chép cảm hứng thị giác'
          }
        }
      },
      experience: {
        title: 'EXPERIENCE',
        items: {
          graphic: {
            title: 'Graphic Designer',
            desc: 'Thiết kế bộ nhận diện thương hiệu, catalogue, ấn phẩm sự kiện và hình ảnh truyền thông cho hơn 40 doanh nghiệp SME.'
          },
          uiux: {
            title: 'UI/UX & Frontend Developer',
            desc: 'Trực tiếp thiết kế giao diện Figma và lập trình frontend cho các nền tảng thương mại điện tử và SaaS Dashboard.'
          },
          lead: {
            title: 'Senior Creative & Web Lead',
            desc: 'Tư vấn chiến lược hình ảnh, trực tiếp triển khai sản phẩm thiết kế và website trọn gói cho khách hàng trong và ngoài nước.'
          }
        }
      },
      portfolio: {
        title: 'PORTFOLIO',
        filters: {
          all: 'ALL',
          graphic: 'GRAPHIC DESIGN',
          web: 'WEB DESIGN'
        },
        projects: {
          vocab: {
            category: 'GRAPHIC DESIGN',
            title: 'Hệ thống hỗ trợ cho những trang web cần vốn từ vựng nhanh',
            client: 'Dự án nhóm',
            year: '2026',
            description:
              'Nhiều trang web cần có một vốn từ khởi đầu khi bắt đầu khởi động để hút khách nên cần tìm hiểu mất thời gian (DỰ ÁN ĐANG PHÁT TRIỂN).'
          },
          taskSplit: {
            category: 'WEB DESIGN',
            title: 'Trang Web hỗ trợ phân chia việc',
            client: 'Dự án riêng',
            year: '2026',
            description:
              'Thiết kế UI/UX theo style Công nghệ chú trọng trải nghiệm cuộn trang mượt mà và trưng bày dự án toàn màn hình.'
          }
        }
      },
      modal: {
        clientLabel: 'Khách hàng:',
        yearLabel: 'Năm:',
        close: 'Đóng xem trước',
        prev: 'Dự án trước',
        next: 'Dự án tiếp theo'
      },
      contact: {
        title: 'CONTACT',
        headline: 'Feel <strong>free</strong> to contact me!',
        subtext:
          'Bạn đang ấp ủ một dự án thiết kế nhận diện thương hiệu, website mới hay hợp tác sáng tạo? Hãy liên hệ với tôi qua các kênh bên dưới hoặc gửi lời nhắn trực tiếp.',
        emailLabel: 'Website & Email',
        phoneLabel: 'Điện thoại & Zalo',
        location: 'TP. Biên Hòa, Việt Nam',
        form: {
          nameLabel: 'Họ và tên',
          namePlaceholder: 'Nhập họ tên của bạn',
          emailLabel: 'Email',
          emailPlaceholder: 'email@congty.vn',
          messageLabel: 'Nội dung trao đổi',
          messagePlaceholder: 'Mô tả ngắn gọn nhu cầu dự án của bạn...',
          submit: 'GỬI TIN NHẮN'
        },
        footerNote: 'THANKS FOR PATIENCE!'
      },
      toast: {
        errName: 'Vui lòng nhập họ và tên của bạn (tối thiểu 2 ký tự).',
        errEmail: 'Vui lòng nhập địa chỉ email hợp lệ (ví dụ: ten@congty.vn).',
        errMessage: 'Vui lòng nhập nội dung cần trao đổi.',
        success: (name, email) =>
          `Cảm ơn ${name}! Tin nhắn của bạn đã được ghi nhận. Thuận sẽ phản hồi qua email ${email} trong thời gian sớm nhất.`
      }
    },

    en: {
      meta: {
        title: 'Nguyễn Tấn Thuận — Graphic Designer & Web Developer'
      },
      mobileMenu: {
        open: 'Open navigation menu',
        close: 'Close navigation menu'
      },
      nav: {
        home: 'HOME',
        about: 'ABOUT ME',
        experience: 'EXPERIENCE',
        portfolio: 'PORTFOLIO',
        contact: 'CONTACT'
      },
      pill: {
        home: 'Home',
        about: 'About Me',
        experience: 'Experience',
        portfolio: 'Portfolio',
        contact: 'Contact'
      },
      hero: {
        greeting: 'HI THERE!',
        im: "I'M",
        name: 'NGUYỄN TẤN THUẬN',
        badge: 'GRAPHIC DESIGNER / WEB DEVELOPER',
        bio: 'Sophomore in Information Technology (Class 25CT111 - Student ID: 125000770).<br>From Bien Hoa City - Dong Nai, Vietnam.',
        cta: 'MORE ABOUT ME'
      },
      about: {
        title: 'ABOUT ME',
        headline: "I'm <strong>Nguyễn Tấn Thuận</strong>, Graphic Designer / Web Developer",
        description:
          'Currently studying Information Technology at Lac Hong University. With a solid foundation in web UI design and databases, I always strive to build thoughtful, satisfying products that deliver practical real-world value.',
        servicesTitle: 'What I Do!',
        services: {
          brand: {
            title: 'PRINT & BRAND DESIGN',
            desc: 'Crafting cohesive visual identity systems, logos, packaging, and crisp editorial print materials.'
          },
          web: {
            title: 'WEB & UI/UX DESIGN',
            desc: 'Designing intuitive websites, landing pages, and digital products optimized for user engagement.'
          },
          frontend: {
            title: 'FRONTEND',
            desc: 'Turning designs into smooth, responsive, high-performance HTML/CSS/JS interfaces.'
          }
        },
        interestTitle: 'INTEREST',
        interests: {
          coffee: {
            title: 'Coffee and books',
            desc: 'Morning pour-over paired with design books'
          },
          ui: {
            title: 'UI & Interface',
            desc: 'Exploring digital products and micro-interactions'
          },
          sketch: {
            title: 'Sketch out ideas',
            desc: 'Hand sketching & capturing visual inspiration'
          }
        }
      },
      experience: {
        title: 'EXPERIENCE',
        items: {
          graphic: {
            title: 'Graphic Designer',
            desc: 'Designed brand identity kits, catalogues, event collaterals, and media visuals for over 40 SMEs.'
          },
          uiux: {
            title: 'UI/UX & Frontend Developer',
            desc: 'Designed Figma interfaces and built frontend code for e-commerce platforms and SaaS dashboards.'
          },
          lead: {
            title: 'Senior Creative & Web Lead',
            desc: 'Advised on visual strategy and delivered end-to-end design and website solutions for local and global clients.'
          }
        }
      },
      portfolio: {
        title: 'PORTFOLIO',
        filters: {
          all: 'ALL',
          graphic: 'GRAPHIC DESIGN',
          web: 'WEB DESIGN'
        },
        projects: {
          vocab: {
            category: 'GRAPHIC DESIGN',
            title: 'Fast Vocabulary Starter System for Websites',
            client: 'Team Project',
            year: '2026',
            description:
              'Helps newly launched websites quickly build an initial vocabulary to attract visitors without time-consuming manual research (IN DEVELOPMENT).'
          },
          taskSplit: {
            category: 'WEB DESIGN',
            title: 'Task Distribution Support Web App',
            client: 'Personal Project',
            year: '2026',
            description:
              'Tech-inspired UI/UX design focused on smooth scrolling interactions and full-screen project showcasing.'
          }
        }
      },
      modal: {
        clientLabel: 'Client:',
        yearLabel: 'Year:',
        close: 'Close preview',
        prev: 'Previous project',
        next: 'Next project'
      },
      contact: {
        title: 'CONTACT',
        headline: 'Feel <strong>free</strong> to contact me!',
        subtext:
          'Have a brand identity, new website, or creative collaboration in mind? Reach out via the channels below or send me a direct message.',
        emailLabel: 'Website & Email',
        phoneLabel: 'Phone & Zalo',
        location: 'Bien Hoa City, Vietnam',
        form: {
          nameLabel: 'Full name',
          namePlaceholder: 'Enter your full name',
          emailLabel: 'Email',
          emailPlaceholder: 'email@company.com',
          messageLabel: 'Message',
          messagePlaceholder: 'Briefly describe your project needs...',
          submit: 'SEND MESSAGE'
        },
        footerNote: 'THANKS FOR PATIENCE!'
      },
      toast: {
        errName: 'Please enter your full name (at least 2 characters).',
        errEmail: 'Please enter a valid email address (e.g. name@company.com).',
        errMessage: 'Please enter your message.',
        success: (name, email) =>
          `Thank you, ${name}! Your message has been received. Thuận will reply via ${email} as soon as possible.`
      }
    },

    zh: {
      meta: {
        title: 'Nguyễn Tấn Thuận — 平面设计师 & Web 开发工程师'
      },
      mobileMenu: {
        open: '打开导航菜单',
        close: '关闭导航菜单'
      },
      nav: {
        home: '首页',
        about: '关于我',
        experience: '经历',
        portfolio: '作品集',
        contact: '联系我'
      },
      pill: {
        home: '首页',
        about: '关于我',
        experience: '经历',
        portfolio: '作品集',
        contact: '联系我'
      },
      hero: {
        greeting: '你好！',
        im: '我是',
        name: 'NGUYỄN TẤN THUẬN',
        badge: '平面设计师 / WEB 开发工程师',
        bio: '信息技术专业大二学生（25CT111 班 - 学号：125000770）。<br>来自越南同奈省边和市。',
        cta: '了解更多'
      },
      about: {
        title: '关于我',
        headline: '我是 <strong>Nguyễn Tấn Thuận</strong>，平面设计师 / Web 开发工程师',
        description:
          '目前就读于乐鸿大学信息技术专业。我具备扎实的网页界面设计与数据库基础，始终致力于打造优质、令人满意且具有实际价值的数字产品。',
        servicesTitle: '我的专长',
        services: {
          brand: {
            title: '平面与品牌设计',
            desc: '打造统一鲜明的品牌视觉识别系统、标志、包装及精良的画册印刷品。'
          },
          web: {
            title: '网页与 UI/UX 设计',
            desc: '设计直观美观的网站、落地页和数字产品，提升用户体验与转化表现。'
          },
          frontend: {
            title: '前端开发',
            desc: '使用标准 HTML/CSS/JS 高效还原界面设计，兼顾流畅交互与加载性能。'
          }
        },
        interestTitle: '兴趣爱好',
        interests: {
          coffee: {
            title: '咖啡与阅读',
            desc: '清晨手冲咖啡与设计书籍相伴'
          },
          ui: {
            title: 'UI 与交互界面',
            desc: '探索数字产品与微交互体验'
          },
          sketch: {
            title: '创意草图',
            desc: '手绘速写与记录视觉灵感'
          }
        }
      },
      experience: {
        title: '个人经历',
        items: {
          graphic: {
            title: '平面设计师',
            desc: '为超过 40 家中小企业设计品牌视觉识别、产品目录、活动物料及宣传视觉。'
          },
          uiux: {
            title: 'UI/UX 与前端开发工程师',
            desc: '负责电商平台与 SaaS 数据后台的 Figma 界面设计及前端代码实现。'
          },
          lead: {
            title: '高级创意与 Web 主管',
            desc: '提供视觉策略咨询，并为海内外客户交付一站式品牌设计与网站开发方案。'
          }
        }
      },
      portfolio: {
        title: '作品集',
        filters: {
          all: '全部',
          graphic: '平面设计',
          web: '网页设计'
        },
        projects: {
          vocab: {
            category: '平面设计',
            title: '网站快速初始词库支持系统',
            client: '团队项目',
            year: '2026',
            description:
              '帮助新上线的网站在起步阶段快速构建初始词库以吸引访客，省去耗时的前期调研（项目开发中）。'
          },
          taskSplit: {
            category: '网页设计',
            title: '任务分配协作支持网站',
            client: '个人项目',
            year: '2026',
            description:
              '采用科技感 UI/UX 风格，注重流畅的滚动浏览体验与全屏项目展示。'
          }
        }
      },
      modal: {
        clientLabel: '客户：',
        yearLabel: '年份：',
        close: '关闭预览',
        prev: '上一个项目',
        next: '下一个项目'
      },
      contact: {
        title: '联系我',
        headline: '欢迎<strong>随时</strong>与我联系！',
        subtext:
          '如果您正在筹划品牌识别设计、全新网站或创意合作，欢迎通过以下方式与我联系，或直接发送留言。',
        emailLabel: '网站与邮箱',
        phoneLabel: '电话 & Zalo',
        location: '越南边和市',
        form: {
          nameLabel: '姓名',
          namePlaceholder: '请输入您的姓名',
          emailLabel: '邮箱',
          emailPlaceholder: 'email@company.com',
          messageLabel: '留言内容',
          messagePlaceholder: '请简要描述您的项目需求...',
          submit: '发送消息'
        },
        footerNote: '感谢您的耐心浏览！'
      },
      toast: {
        errName: '请输入您的姓名（至少 2 个字符）。',
        errEmail: '请输入有效的电子邮箱地址（例如：name@company.com）。',
        errMessage: '请输入您想沟通的内容。',
        success: (name, email) =>
          `感谢您，${name}！您的留言已收到，我会尽快通过邮箱 ${email} 回复您。`
      }
    }
  };

  const PROJECT_ID_MAP = {
    'vocab-system': 'vocab',
    'task-split-web': 'taskSplit'
  };

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const getNestedValue = (obj, path) =>
    path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);

  const readSavedLang = () => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED_LANGS.includes(saved) ? saved : 'vi';
    } catch {
      return 'vi';
    }
  };

  const saveLang = (lang) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures in restricted browsing contexts.
    }
  };

  /**
   * Internationalization state & DOM synchronization (VI / EN / 中文).
   */
  function createI18nController() {
    let currentLang = readSavedLang();
    const listeners = [];

    const getLang = () => currentLang;
    const getDict = () => I18N[currentLang] || I18N.vi;

    const applyTranslations = (lang) => {
      if (!SUPPORTED_LANGS.includes(lang)) return;
      currentLang = lang;
      saveLang(lang);

      const dict = getDict();
      document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
      if (dict.meta && dict.meta.title) {
        document.title = dict.meta.title;
      }

      document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
        const isActive = btn.dataset.lang === lang;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const value = getNestedValue(dict, el.dataset.i18n);
        if (typeof value === 'string') {
          el.textContent = value;
        }
      });

      document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        const value = getNestedValue(dict, el.dataset.i18nHtml);
        if (typeof value === 'string') {
          el.innerHTML = value;
        }
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const value = getNestedValue(dict, el.dataset.i18nPlaceholder);
        if (typeof value === 'string') {
          el.setAttribute('placeholder', value);
        }
      });

      document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
        const value = getNestedValue(dict, el.dataset.i18nAria);
        if (typeof value === 'string') {
          el.setAttribute('aria-label', value);
          if (el.classList.contains('pill-link')) {
            el.setAttribute('title', value);
          }
        }
      });

      document.querySelectorAll('.portfolio-card[data-project-id]').forEach((card) => {
        const projectKey = PROJECT_ID_MAP[card.dataset.projectId];
        const project = projectKey && dict.portfolio && dict.portfolio.projects
          ? dict.portfolio.projects[projectKey]
          : null;
        if (!project) return;

        card.dataset.title = project.title;
        card.dataset.categoryLabel = project.category;
        card.dataset.client = project.client;
        card.dataset.year = project.year;
        card.dataset.description = project.description;

        const img = card.querySelector('img');
        if (img) img.alt = project.title;
      });

      listeners.forEach((fn) => fn(lang, dict));
    };

    document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.dataset.lang;
        if (nextLang && nextLang !== currentLang) {
          applyTranslations(nextLang);
        }
      });
    });

    const onChange = (fn) => {
      listeners.push(fn);
    };

    return { getLang, getDict, applyTranslations, onChange };
  }

  /**
   * Navigation, smooth scrolling, scroll-spy, and mobile drawer controller.
   */
  function initNavigation(i18n) {
    const sections = Array.from(document.querySelectorAll('section[data-section]'));
    const sidebar = document.getElementById('sidebar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const sidebarBackdrop = document.getElementById('sidebar-backdrop');
    const sidebarLinks = Array.from(document.querySelectorAll('.sidebar-link[data-section]'));
    const pillLinks = Array.from(document.querySelectorAll('.pill-link[data-section]'));
    const allNavLinks = [...sidebarLinks, ...pillLinks];
    const desktopMedia = window.matchMedia('(min-width: 992px)');

    let activeSectionId = '';
    let isScrollingTicking = false;

    const syncMobileBtnLabel = (isOpen) => {
      if (!mobileMenuBtn) return;
      const dict = i18n.getDict();
      mobileMenuBtn.setAttribute(
        'aria-label',
        isOpen ? dict.mobileMenu.close : dict.mobileMenu.open
      );
    };

    const setDrawerOpen = (isOpen) => {
      if (!sidebar || !mobileMenuBtn || !sidebarBackdrop) return;
      sidebar.classList.toggle('is-open', isOpen);
      mobileMenuBtn.classList.toggle('is-active', isOpen);
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      syncMobileBtnLabel(isOpen);
      sidebarBackdrop.classList.toggle('is-visible', isOpen);
      sidebarBackdrop.setAttribute('aria-hidden', String(!isOpen));
    };

    i18n.onChange(() => {
      const isOpen = Boolean(sidebar && sidebar.classList.contains('is-open'));
      syncMobileBtnLabel(isOpen);
    });

    const setActiveNav = (sectionId) => {
      if (!sectionId || sectionId === activeSectionId) return;
      activeSectionId = sectionId;

      allNavLinks.forEach((link) => {
        const isMatch = link.dataset.section === sectionId;
        link.classList.toggle('active', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const resolveActiveSection = () => {
      if (!sections.length) return;

      const docEl = document.documentElement;
      const nearBottom =
        window.scrollY + window.innerHeight >= docEl.scrollHeight - 6;
      if (nearBottom) {
        setActiveNav(sections[sections.length - 1].dataset.section);
        return;
      }

      const probeY = window.innerHeight * 0.35;
      let current = sections[0];

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = section;
        } else {
          break;
        }
      }

      setActiveNav(current.dataset.section);
    };

    const onScroll = () => {
      if (isScrollingTicking) return;
      isScrollingTicking = true;
      window.requestAnimationFrame(() => {
        resolveActiveSection();
        isScrollingTicking = false;
      });
    };

    const scrollToTarget = (targetId) => {
      const target = document.getElementById(targetId);
      if (!target) return;

      setDrawerOpen(false);
      setActiveNav(targetId);

      target.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start'
      });
    };

    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener('click', () => {
        const isCurrentlyOpen = sidebar && sidebar.classList.contains('is-open');
        setDrawerOpen(!isCurrentlyOpen);
      });
    }

    if (sidebarBackdrop) {
      sidebarBackdrop.addEventListener('click', () => setDrawerOpen(false));
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && sidebar && sidebar.classList.contains('is-open')) {
        setDrawerOpen(false);
        if (mobileMenuBtn) mobileMenuBtn.focus();
      }
    });

    const handleDesktopChange = (event) => {
      if (event.matches) {
        setDrawerOpen(false);
      }
    };
    if (desktopMedia.addEventListener) {
      desktopMedia.addEventListener('change', handleDesktopChange);
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (event) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const targetId = href.slice(1);
        if (!document.getElementById(targetId)) return;

        event.preventDefault();
        scrollToTarget(targetId);
      });
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    resolveActiveSection();
  }

  /**
   * Portfolio category filtering and accessible lightbox modal.
   */
  function initPortfolio(i18n) {
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
    const cards = Array.from(document.querySelectorAll('#portfolio-grid .portfolio-card'));
    const modal = document.getElementById('portfolio-modal');

    if (!cards.length) return;

    const applyFilter = (filterValue) => {
      filterButtons.forEach((btn) => {
        const isActive = btn.dataset.filter === filterValue;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      cards.forEach((card) => {
        const matches = filterValue === 'all' || card.dataset.category === filterValue;
        const wasHidden = card.classList.contains('is-hidden');
        card.classList.toggle('is-hidden', !matches);

        if (matches && wasHidden && typeof card.animate === 'function' && !prefersReducedMotion()) {
          card.animate(
            [
              { opacity: 0, transform: 'translateY(10px) scale(0.98)' },
              { opacity: 1, transform: 'translateY(0) scale(1)' }
            ],
            { duration: 260, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          );
        }
      });
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.dataset.filter || 'all');
      });
    });

    if (!modal) return;

    const modalBackdrop = modal.querySelector('.modal-backdrop');
    const closeBtn = document.getElementById('modal-close');
    const prevBtn = document.getElementById('modal-prev');
    const nextBtn = document.getElementById('modal-next');
    const modalImg = document.getElementById('modal-img');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalClient = document.getElementById('modal-client');
    const modalYear = document.getElementById('modal-year');
    const modalDescription = document.getElementById('modal-description');

    let currentVisibleIndex = 0;
    let lastFocusedTrigger = null;

    const getVisibleCards = () => cards.filter((card) => !card.classList.contains('is-hidden'));

    const renderModalCard = (card) => {
      if (!card) return;
      const thumbImg = card.querySelector('img');
      const imgSrc = card.dataset.img || (thumbImg ? thumbImg.getAttribute('src') : '');
      const title = card.dataset.title || '';

      if (modalImg) {
        modalImg.src = imgSrc;
        modalImg.alt = title;
      }
      if (modalCategory) modalCategory.textContent = card.dataset.categoryLabel || '';
      if (modalTitle) modalTitle.textContent = title;
      if (modalClient) modalClient.textContent = card.dataset.client || '';
      if (modalYear) modalYear.textContent = card.dataset.year || '';
      if (modalDescription) modalDescription.textContent = card.dataset.description || '';

      const visibleCount = getVisibleCards().length;
      if (prevBtn) prevBtn.disabled = visibleCount <= 1;
      if (nextBtn) nextBtn.disabled = visibleCount <= 1;
    };

    i18n.onChange(() => {
      if (!modal.hidden) {
        const visibleCards = getVisibleCards();
        if (visibleCards[currentVisibleIndex]) {
          renderModalCard(visibleCards[currentVisibleIndex]);
        }
      }
    });

    const openModal = (card) => {
      const visibleCards = getVisibleCards();
      const index = visibleCards.indexOf(card);
      if (index === -1) return;

      lastFocusedTrigger = document.activeElement;
      currentVisibleIndex = index;
      renderModalCard(visibleCards[currentVisibleIndex]);

      modal.hidden = false;
      document.body.style.overflow = 'hidden';

      if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';

      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus();
      }
      lastFocusedTrigger = null;
    };

    const stepModal = (delta) => {
      const visibleCards = getVisibleCards();
      if (visibleCards.length <= 1) return;

      currentVisibleIndex =
        (currentVisibleIndex + delta + visibleCards.length) % visibleCards.length;
      renderModalCard(visibleCards[currentVisibleIndex]);
    };

    cards.forEach((card) => {
      card.addEventListener('click', () => openModal(card));
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openModal(card);
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
    if (prevBtn) prevBtn.addEventListener('click', () => stepModal(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepModal(1));

    document.addEventListener('keydown', (event) => {
      if (modal.hidden) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepModal(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepModal(1);
      } else if (event.key === 'Tab') {
        const focusable = Array.from(
          modal.querySelectorAll('button:not([disabled]), [tabindex]:not([tabindex="-1"])')
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /**
   * One-time animated count-up for .stat-number[data-target] elements if present.
   */
  function initStatsCounter() {
    const aboutSection = document.getElementById('about');
    const statNumbers = Array.from(document.querySelectorAll('.stat-number[data-target]'));
    if (!aboutSection || !statNumbers.length) return;

    let hasAnimated = false;

    const runCountUp = () => {
      if (hasAnimated) return;
      hasAnimated = true;

      if (prefersReducedMotion()) {
        statNumbers.forEach((el) => {
          const target = Number(el.dataset.target) || 0;
          const suffix = el.dataset.suffix || '';
          el.textContent = `${target}${suffix}`;
        });
        return;
      }

      const duration = 1100;
      const startTime = performance.now();

      const tick = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        statNumbers.forEach((el) => {
          const target = Number(el.dataset.target) || 0;
          const suffix = el.dataset.suffix || '';
          const currentValue = Math.round(target * eased);
          el.textContent = `${currentValue}${suffix}`;
        });

        if (progress < 1) {
          window.requestAnimationFrame(tick);
        }
      };

      window.requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      runCountUp();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            runCountUp();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(aboutSection);
  }

  /**
   * Client-side validation and localized toast feedback for #contact-form.
   */
  function initContactForm(i18n) {
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    const toast = document.getElementById('form-toast');

    if (!form || !nameInput || !emailInput || !messageInput || !toast) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    let toastTimer = null;
    let lastToastState = null;

    const resolveToastText = (key, args) => {
      const dict = i18n.getDict();
      const entry = dict.toast && dict.toast[key];
      return typeof entry === 'function' ? entry(...args) : entry || '';
    };

    const showToast = (key, isError, args = []) => {
      if (toastTimer) {
        window.clearTimeout(toastTimer);
        toastTimer = null;
      }

      lastToastState = { key, isError, args };
      toast.textContent = resolveToastText(key, args);
      toast.classList.toggle('is-error', Boolean(isError));
      toast.hidden = false;

      if (!isError) {
        toastTimer = window.setTimeout(() => {
          toast.hidden = true;
          lastToastState = null;
        }, 6500);
      }
    };

    i18n.onChange(() => {
      if (!toast.hidden && lastToastState) {
        toast.textContent = resolveToastText(lastToastState.key, lastToastState.args);
      }
    });

    [nameInput, emailInput, messageInput].forEach((input) => {
      input.addEventListener('input', () => {
        if (!toast.hidden && toast.classList.contains('is-error')) {
          toast.hidden = true;
          toast.classList.remove('is-error');
          lastToastState = null;
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      if (name.length < 2) {
        showToast('errName', true);
        nameInput.focus();
        return;
      }

      if (!emailRegex.test(email)) {
        showToast('errEmail', true);
        emailInput.focus();
        return;
      }

      if (!message) {
        showToast('errMessage', true);
        messageInput.focus();
        return;
      }

      showToast('success', false, [name, email]);
      form.reset();
    });
  }

  /**
   * Defensive image fallback handler so broken images never leave dead frames.
   */
  function initImageFallbacks() {
    const fallbackSvg =
      'data:image/svg+xml;charset=UTF-8,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
          '<rect width="400" height="300" fill="#1A1A1A"/>' +
          '<rect x="16" y="16" width="368" height="268" fill="none" stroke="#F5B427" stroke-width="2" stroke-dasharray="6 6"/>' +
          '<text x="200" y="155" fill="#F5B427" font-family="sans-serif" font-size="16" font-weight="700" text-anchor="middle">NGUYỄN TẤN THUẬN</text>' +
        '</svg>'
      );

    document.querySelectorAll('img').forEach((img) => {
      img.addEventListener('error', () => {
        if (img.dataset.fallbackApplied === 'true') return;
        img.dataset.fallbackApplied = 'true';
        img.src = fallbackSvg;
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const i18n = createI18nController();
    initNavigation(i18n);
    initPortfolio(i18n);
    initStatsCounter();
    initContactForm(i18n);
    initImageFallbacks();
    i18n.applyTranslations(i18n.getLang());
  });
})();
