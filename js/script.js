/* ============================================
   河南载高科技有限公司 - 交互脚本
   ============================================ */

document.addEventListener("DOMContentLoaded", function () {

    // ========== DOM 元素 ==========
    const navbar = document.getElementById("navbar");
    const navMenu = document.getElementById("navMenu");
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.querySelectorAll(".nav-link");

    // ========== 1. 移动端汉堡菜单 ==========

    // 创建遮罩层
    const overlay = document.createElement("div");
    overlay.className = "nav-overlay";
    document.body.appendChild(overlay);

    function openMenu() {
        navMenu.classList.add("active");
        hamburger.classList.add("active");
        overlay.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeMenu() {
        navMenu.classList.remove("active");
        hamburger.classList.remove("active");
        overlay.classList.remove("active");
        document.body.style.overflow = "";
    }

    hamburger.addEventListener("click", function () {
        if (navMenu.classList.contains("active")) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    overlay.addEventListener("click", closeMenu);

    // 点击导航链接后关闭菜单
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            closeMenu();
        });
    });

    // ========== 2. 导航栏滚动阴影 ==========
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // ========== 3. 导航栏当前板块高亮 ==========
    // 获取所有需要监听滚动的板块
    const sections = [];
    navLinks.forEach(function (link) {
        var href = link.getAttribute("href");
        if (href && href.startsWith("#")) {
            var section = document.querySelector(href);
            if (section) {
                sections.push({ link: link, section: section });
            }
        }
    });

    function updateActiveLink() {
        var scrollPos = window.scrollY + 120;

        var currentSection = null;
        sections.forEach(function (item) {
            if (item.section.offsetTop <= scrollPos) {
                currentSection = item;
            }
        });

        // 如果滚动到页面底部，高亮最后一个链接
        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
            currentSection = sections[sections.length - 1];
        }

        navLinks.forEach(function (link) {
            link.classList.remove("active");
        });

        if (currentSection) {
            currentSection.link.classList.add("active");
        }
    }

    window.addEventListener("scroll", updateActiveLink);
    updateActiveLink(); // 初始调用

    // ========== 4. 滚动淡入动画 (Intersection Observer) ==========
    // 需要添加动画的元素
    var fadeElements = document.querySelectorAll(
        ".product-card, .team-card, .advantage-item, .about-image, .about-stats, .contact-item, .contact-map"
    );

    // 为每个需要动画的元素添加类名
    fadeElements.forEach(function (el) {
        el.classList.add("fade-in-element");
    });

    var observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    // 元素显示后不再观察
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        }
    );

    fadeElements.forEach(function (el) {
        observer.observe(el);
    });

    // ========== 5. 页面加载时 Hero 区域动画 ==========
    // Hero 内容立即显示（因为在首屏，不需要等待滚动）
    var heroTitle = document.querySelector(".hero-title");
    var heroSubtitle = document.querySelector(".hero-subtitle");
    var heroDesc = document.querySelector(".hero-desc");
    var heroBtn = document.querySelector(".hero .btn-primary");

    if (heroTitle) {
        heroTitle.style.opacity = "0";
        heroTitle.style.transform = "translateY(20px)";
        heroTitle.style.transition = "opacity 0.8s ease, transform 0.8s ease";
        setTimeout(function () {
            heroTitle.style.opacity = "1";
            heroTitle.style.transform = "translateY(0)";
        }, 100);
    }

    if (heroSubtitle) {
        heroSubtitle.style.opacity = "0";
        heroSubtitle.style.transform = "translateY(20px)";
        heroSubtitle.style.transition = "opacity 0.8s ease, transform 0.8s ease";
        setTimeout(function () {
            heroSubtitle.style.opacity = "1";
            heroSubtitle.style.transform = "translateY(0)";
        }, 350);
    }

    if (heroDesc) {
        heroDesc.style.opacity = "0";
        heroDesc.style.transform = "translateY(20px)";
        heroDesc.style.transition = "opacity 0.8s ease, transform 0.8s ease";
        setTimeout(function () {
            heroDesc.style.opacity = "1";
            heroDesc.style.transform = "translateY(0)";
        }, 600);
    }

    if (heroBtn) {
        heroBtn.style.opacity = "0";
        heroBtn.style.transform = "translateY(20px)";
        heroBtn.style.transition = "opacity 0.8s ease, transform 0.8s ease";
        setTimeout(function () {
            heroBtn.style.opacity = "1";
            heroBtn.style.transform = "translateY(0)";
        }, 850);
    }

});
