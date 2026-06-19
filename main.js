// --- Data ---
const projects = [
    {
        title: "SNS 브랜딩 프로젝트",
        client: "OO기업",
        period: "2025.03~2025.06",
        description: "인스타그램 공식 채널 톤앤매너 리뉴얼 및 정기 콘텐츠 발행. 브랜드 인지도 향상을 위한 숏폼(릴스) 콘텐츠 기획.",
        result: "팔로워 300% 증가",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        title: "B2B 타겟 리드 제너레이션 캠페인",
        client: "A스타트업",
        period: "2024.09~2024.12",
        description: "링크드인 및 메타 스폰서드 광고 집행. 타겟 페르소나별 A/B 테스트 진행 및 랜딩 페이지 최적화.",
        result: "전환율 45% 개선",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        title: "신제품 런칭 프로모션 기획",
        client: "뷰티 브랜드 C사",
        period: "2024.05~2024.07",
        description: "인플루언서 시딩 및 바이럴 마케팅 전개. 네이버 블로그/카페/체험단 운영.",
        result: "초도 물량 완판",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

const marketingSkills = [
    { name: "SNS 마케팅 (Meta, IG)", percent: 90, icon: "fas fa-hashtag" },
    { name: "콘텐츠 기획 및 제작", percent: 85, icon: "fas fa-pen-nib" },
    { name: "퍼포먼스 광고 집행", percent: 80, icon: "fas fa-bullseye" },
    { name: "데이터 분석 (GA4)", percent: 75, icon: "fas fa-chart-pie" }
];

const toolSkills = [
    { name: "Figma / Photoshop", percent: 85, icon: "fab fa-figma" },
    { name: "Premiere Pro", percent: 70, icon: "fas fa-video" },
    { name: "Excel / Spreadsheets", percent: 95, icon: "fas fa-table" },
    { name: "Notion / Slack", percent: 90, icon: "fas fa-tasks" }
];


// --- DOM Elements ---
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.innerHTML = navLinks.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });

    // 2. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Render Projects
    const projectsContainer = document.getElementById('projects-container');
    projects.forEach((proj, index) => {
        const delay = index * 0.2;
        const card = document.createElement('div');
        card.className = 'project-card fade-in';
        card.style.transitionDelay = `${delay}s`;
        card.innerHTML = `
            <img src="${proj.image}" alt="${proj.title}" class="project-img">
            <div class="project-info">
                <div class="project-client">${proj.client} | ${proj.period}</div>
                <h3 class="project-title">${proj.title}</h3>
                <p class="project-desc">${proj.description}</p>
                <div class="project-result"><i class="fas fa-trophy" style="margin-right: 5px;"></i> ${proj.result}</div>
            </div>
        `;
        projectsContainer.appendChild(card);
    });

    // 4. Render Skills
    const renderSkills = (skills, containerId) => {
        const container = document.getElementById(containerId);
        skills.forEach((skill, index) => {
            const delay = index * 0.1;
            const skillEl = document.createElement('div');
            skillEl.className = 'skill-item fade-in';
            skillEl.style.transitionDelay = `${delay}s`;
            skillEl.innerHTML = `
                <div class="skill-info">
                    <span class="skill-name"><i class="${skill.icon}"></i> ${skill.name}</span>
                    <span class="skill-percent">${skill.percent}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress" style="transform: scaleX(0);" data-percent="${skill.percent}"></div>
                </div>
            `;
            container.appendChild(skillEl);
        });
    };

    renderSkills(marketingSkills, 'marketing-skills');
    renderSkills(toolSkills, 'tool-skills');

    // 5. Intersection Observer for Animations
    const fadeElements = document.querySelectorAll('.fade-in, .about-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                
                // Animate progress bars if inside skills section
                if(entry.target.classList.contains('skill-item')) {
                    const progress = entry.target.querySelector('.progress');
                    const percent = progress.getAttribute('data-percent');
                    progress.style.transform = `scaleX(${percent / 100})`;
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        if(!el.classList.contains('fade-in')) el.classList.add('fade-in');
        observer.observe(el);
    });

    // 6. Chart.js Implementation
    initCharts();
});

function initCharts() {
    // 공통 폰트 설정
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = "'Inter', sans-serif";

    // 1. Conversion Chart (Bar)
    const ctxConversion = document.getElementById('conversionChart').getContext('2d');
    new Chart(ctxConversion, {
        type: 'bar',
        data: {
            labels: ['1분기', '2분기', '3분기', '4분기(캠페인 후)'],
            datasets: [{
                label: '광고 전환율 (%)',
                data: [1.2, 1.5, 1.4, 4.5],
                backgroundColor: [
                    'rgba(59, 130, 246, 0.2)',
                    'rgba(59, 130, 246, 0.2)',
                    'rgba(59, 130, 246, 0.2)',
                    'rgba(139, 92, 246, 0.8)' // 강조
                ],
                borderColor: [
                    'rgba(59, 130, 246, 1)',
                    'rgba(59, 130, 246, 1)',
                    'rgba(59, 130, 246, 1)',
                    'rgba(139, 92, 246, 1)'
                ],
                borderWidth: 1,
                borderRadius: 5
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                title: {
                    display: true,
                    text: '캠페인 전후 전환율 변화',
                    color: '#f8fafc',
                    font: { size: 16, family: "'Outfit', sans-serif" }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(255, 255, 255, 0.05)' }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });

    // 2. Reach/Follower Chart (Line)
    const ctxReach = document.getElementById('reachChart').getContext('2d');
    
    // 그라데이션 생성
    let gradient = ctxReach.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(139, 92, 246, 0.5)');   
    gradient.addColorStop(1, 'rgba(139, 92, 246, 0)');

    new Chart(ctxReach, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
            datasets: [{
                label: 'SNS 팔로워 수',
                data: [1000, 1150, 1400, 2100, 3200, 4000],
                borderColor: '#8b5cf6',
                backgroundColor: gradient,
                borderWidth: 3,
                tension: 0.4, // 부드러운 곡선
                fill: true,
                pointBackgroundColor: '#3b82f6',
                pointBorderColor: '#fff',
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                title: {
                    display: true,
                    text: 'SNS 리뉴얼 후 팔로워 성장 추이',
                    color: '#f8fafc',
                    font: { size: 16, family: "'Outfit', sans-serif" }
                }
            },
            scales: {
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });
}
