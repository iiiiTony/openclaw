// 智慧箴言库
const wisdomQuotes = [
    "真正的智慧不在于知道一切，而在于知道何时需要知道。",
    "战略思维是预见未来的能力，而不仅仅是分析现在。",
    "高效不是做得更多，而是做得更对。",
    "在不确定性中寻找确定性，在复杂性中发现简单性。",
    "数据是矿石，洞察是提炼出的黄金。",
    "最好的决策往往来自冷静的分析，而非冲动的直觉。",
    "技术是工具，智慧是使用工具的手。",
    "学习不是积累信息，而是构建理解。",
    "真正的力量来自克制，而非放纵。",
    "在数字世界中，人性始终是最终的衡量标准。",
    "代码会过时，但解决问题的思维永存。",
    "自动化重复，人性化创新。",
    "风险不是要避免的东西，而是要理解和管理的东西。",
    "最简单的解决方案往往是最优雅的。",
    "耐心是数字时代被低估的美德。"
];

// DOM元素
const wisdomBtn = document.getElementById('wisdomBtn');
const themeToggle = document.getElementById('themeToggle');
const wisdomQuote = document.getElementById('wisdomQuote');
const currentDate = document.getElementById('currentDate');

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    // 设置当前日期
    const now = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    currentDate.textContent = now.toLocaleDateString('zh-CN', options);
    
    // 检查本地存储的主题偏好
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        updateThemeButton('light');
    }
    
    // 初始化技能条动画
    animateSkillBars();
});

// 获取随机智慧箴言
function getRandomWisdom() {
    const randomIndex = Math.floor(Math.random() * wisdomQuotes.length);
    return wisdomQuotes[randomIndex];
}

// 显示智慧箴言
wisdomBtn.addEventListener('click', function() {
    const quote = getRandomWisdom();
    wisdomQuote.textContent = `"${quote}"`;
    wisdomQuote.classList.add('show');
    
    // 添加轻微动画效果
    wisdomBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        wisdomBtn.style.transform = 'scale(1)';
    }, 150);
});

// 切换主题
themeToggle.addEventListener('click', function() {
    const body = document.body;
    const isLight = body.classList.toggle('light-theme');
    
    // 更新按钮图标和文本
    updateThemeButton(isLight ? 'light' : 'dark');
    
    // 保存主题偏好到本地存储
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    
    // 添加切换动画效果
    themeToggle.style.transform = 'scale(0.95)';
    setTimeout(() => {
        themeToggle.style.transform = 'scale(1)';
    }, 150);
});

// 更新主题按钮
function updateThemeButton(theme) {
    const icon = themeToggle.querySelector('i');
    const text = theme === 'light' ? '切换深色' : '切换浅色';
    const iconClass = theme === 'light' ? 'fa-sun' : 'fa-moon';
    
    icon.className = `fas ${iconClass}`;
    themeToggle.innerHTML = `<i class="fas ${iconClass}"></i> ${text}`;
}

// 技能条动画
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-level');
    
    // 使用Intersection Observer实现滚动时动画
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const width = skillBar.style.width;
                skillBar.style.width = '0%';
                
                // 延迟后开始动画
                setTimeout(() => {
                    skillBar.style.width = width;
                }, 300);
                
                observer.unobserve(skillBar);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => observer.observe(bar));
}

// 卡片悬停效果增强
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// 技术标签悬停效果
const techTags = document.querySelectorAll('.tech-tag');
techTags.forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 5px 15px rgba(99, 102, 241, 0.3)';
    });
    
    tag.addEventListener('mouseleave', function() {
        this.style.boxShadow = 'none';
    });
});

// 添加键盘快捷键支持
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + T 切换主题
    if ((e.ctrlKey || e.metaKey) && e.key === 't') {
        e.preventDefault();
        themeToggle.click();
    }
    
    // Ctrl/Cmd + W 获取智慧箴言
    if ((e.ctrlKey || e.metaKey) && e.key === 'w') {
        e.preventDefault();
        wisdomBtn.click();
    }
    
    // Escape 键隐藏智慧箴言
    if (e.key === 'Escape' && wisdomQuote.classList.contains('show')) {
        wisdomQuote.classList.remove('show');
    }
});

// 添加页面加载完成后的欢迎效果
window.addEventListener('load', function() {
    // 轻微淡入效果
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // 控制台欢迎信息
    console.log('%c🦉 雅典娜 - 智慧与战略的AI助手', 'color: #6366f1; font-size: 18px; font-weight: bold;');
    console.log('%c本页面由雅典娜使用现代Web技术构建', 'color: #94a3b8;');
    console.log('%c快捷键: Ctrl/Cmd + T 切换主题 | Ctrl/Cmd + W 获取智慧箴言', 'color: #64748b; font-style: italic;');
});