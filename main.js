// 菜单数据
const menuData = {
    drinks: [
        { name: '意式浓缩', ingredients: '咖啡豆、水', price: '¥28', image: 'img10.jpg' },
        { name: '美式咖啡', ingredients: '咖啡豆、热水', price: '¥32', image: 'img11.jpg' },
        { name: '拿铁', ingredients: '咖啡、牛奶、奶泡', price: '¥38', image: 'img12.jpg' },
        { name: '卡布奇诺', ingredients: '咖啡、牛奶、奶泡', price: '¥36', image: 'img13.jpg' }
    ],
    deserts: [
        { name: '草莓蛋糕', ingredients: '草莓、奶油、蛋糕', price: '¥48', image: 'img16.jpg' },
        { name: '提拉米苏', ingredients: '马斯卡彭、咖啡、可可', price: '¥52', image: 'img17.jpg' },
        { name: '马卡龙', ingredients: '杏仁粉、糖、奶油', price: '¥58', image: 'img18.jpg' },
        { name: '芝士蛋糕', ingredients: '芝士、饼干、奶油', price: '¥45', image: 'img19.jpg' }
    ],
    food: [
        { name: '三明治', ingredients: '面包、蔬菜、肉类', price: '¥38', image: 'img28.jpg' },
        { name: '沙拉', ingredients: '新鲜蔬菜、酱汁', price: '¥42', image: 'img29.jpg' },
        { name: '意面', ingredients: '意大利面、酱汁', price: '¥58', image: 'img30.jpg' },
        { name: '帕尼尼', ingredients: '面包、芝士、蔬菜', price: '¥45', image: 'img31.jpg' }
    ]
};

// 全局变量
let currentCategory = 'deserts';
let currentMenuIndex = 0;
let isScrolling = false;

// DOM元素
const headerMenuBtn = document.getElementById('headerMenuBtn');
const blurSidebar = document.getElementById('blurSidebar');
const currentDateEl = document.getElementById('currentDate');
const categoryTabs = document.querySelectorAll('.category-tab');
const menuNavLeft = document.getElementById('menuNavLeft');
const menuNavRight = document.getElementById('menuNavRight');
const menuPolaroidImage = document.getElementById('menuPolaroidImage');
const menuPostageImage = document.getElementById('menuPostageImage');
const menuItemInfo = document.querySelector('.menu-item-info');
const mainContainer = document.querySelector('.main-container');

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    initDate();
    initMenuToggle();
    initScrollSnap();
    initMenu();
    initAnimations();
});

// 设置日期
function initDate() {
    const today = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    currentDateEl.textContent = today.toLocaleDateString('ja-JP', options);
}

// 菜单按钮功能
function initMenuToggle() {
    headerMenuBtn.addEventListener('click', () => {
        // 这里可以添加打开侧边栏的逻辑
        // 根据设计图，MEUN按钮可能打开一个导航菜单
        alert('Menu clicked - 可以添加导航功能');
    });
}

// 滚动吸附功能
function initScrollSnap() {
    let scrollTimeout;
    
    mainContainer.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        isScrolling = true;
        
        scrollTimeout = setTimeout(() => {
            isScrolling = false;
        }, 150);
    });

    // 监听滚动完成，确保停留在某一页
    mainContainer.addEventListener('scrollend', () => {
        snapToSection();
    });

    // 平滑滚动优化
    mainContainer.addEventListener('wheel', (e) => {
        clearTimeout(scrollTimeout);
        
        scrollTimeout = setTimeout(() => {
            const sections = document.querySelectorAll('.page-section');
            const scrollPosition = mainContainer.scrollTop;
            const windowHeight = mainContainer.clientHeight;
            
            sections.forEach((section) => {
                const sectionTop = section.offsetTop;
                const sectionBottom = sectionTop + section.offsetHeight;
                
                if (scrollPosition >= sectionTop - 100 && scrollPosition <= sectionBottom + 100) {
                    const distanceToTop = Math.abs(scrollPosition - sectionTop);
                    const distanceToBottom = Math.abs(scrollPosition - sectionBottom);
                    
                    if (distanceToTop < distanceToBottom && distanceToTop < windowHeight * 0.3) {
                        section.scrollIntoView({ behavior: 'smooth' });
                    } else if (distanceToBottom < windowHeight * 0.3) {
                        section.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            });
        }, 100);
    }, { passive: true });
}

// 吸附到最近的section
function snapToSection() {
    const sections = document.querySelectorAll('.page-section');
    const scrollPosition = mainContainer.scrollTop;
    let closestSection = null;
    let closestDistance = Infinity;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const distance = Math.abs(scrollPosition - sectionTop);
        
        if (distance < closestDistance) {
            closestDistance = distance;
            closestSection = section;
        }
    });
    
    if (closestSection && closestDistance < 200) {
        closestSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// 菜单功能
function initMenu() {
    // 分类切换
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentCategory = tab.getAttribute('data-category');
            currentMenuIndex = 0;
            updateMenuDisplay();
        });
    });

    // 左右导航
    menuNavLeft.addEventListener('click', () => {
        const items = menuData[currentCategory];
        if (currentMenuIndex > 0) {
            currentMenuIndex--;
        } else {
            currentMenuIndex = items.length - 1;
        }
        updateMenuDisplay();
    });

    menuNavRight.addEventListener('click', () => {
        const items = menuData[currentCategory];
        if (currentMenuIndex < items.length - 1) {
            currentMenuIndex++;
        } else {
            currentMenuIndex = 0;
        }
        updateMenuDisplay();
    });

    // 初始显示
    updateMenuDisplay();
}

// 更新菜单显示
function updateMenuDisplay() {
    const items = menuData[currentCategory];
    const currentItem = items[currentMenuIndex];
    
    if (currentItem) {
        // 更新图片
        menuPolaroidImage.src = `素材_CafeDeParis/写真素材_CafeDeParis/${currentItem.image}`;
        menuPostageImage.src = `素材_CafeDeParis/写真素材_CafeDeParis/${currentItem.image}`;
        
        // 更新信息
        const infoRows = menuItemInfo.querySelectorAll('.info-row');
        if (infoRows.length >= 2) {
            // 更新配料
            const ingredientsLine = infoRows[0].querySelector('.info-line');
            if (ingredientsLine) {
                ingredientsLine.textContent = currentItem.ingredients;
                ingredientsLine.style.color = 'var(--text-dark)';
                ingredientsLine.style.fontSize = '14px';
            }
            
            // 更新价格
            const priceLine = infoRows[1].querySelector('.info-line');
            if (priceLine) {
                priceLine.textContent = currentItem.price;
                priceLine.style.color = 'var(--dark-red)';
                priceLine.style.fontSize = '18px';
                priceLine.style.fontWeight = '700';
            }
        }
    }
}

// 动画初始化
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 观察所有需要动画的元素
    document.querySelectorAll('.fade-in').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });

    // 页面加载时的初始动画
    setTimeout(() => {
        document.querySelectorAll('.fade-in').forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 100);
}

// 键盘导航支持
document.addEventListener('keydown', (e) => {
    // 左右箭头切换菜单（仅在菜单页面）
    const menuSection = document.getElementById('menu');
    const menuRect = menuSection.getBoundingClientRect();
    const isMenuVisible = menuRect.top < window.innerHeight && menuRect.bottom > 0;
    
    if (isMenuVisible) {
        if (e.key === 'ArrowLeft') {
            menuNavLeft.click();
        } else if (e.key === 'ArrowRight') {
            menuNavRight.click();
        }
    }
});
