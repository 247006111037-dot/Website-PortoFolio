const skillsData = [
    { id: 1, name: 'HTML5', category: 'frontend', icon: '🌐', desc: 'Struktur web modern & semantik' },
    { id: 2, name: 'CSS3', category: 'frontend', icon: '🎨', desc: 'Styling, animasi, & responsive' },
    { id: 3, name: 'JavaScript', category: 'frontend', icon: '⚡', desc: 'Interaktivitas & DOM manipulation' },
    { id: 4, name: 'React', category: 'frontend', icon: '⚛️', desc: 'UI components & SPA' },
    { id: 5, name: 'Node.js', category: 'backend', icon: '🚀', desc: 'Backend JavaScript' },
    { id: 6, name: 'PHP', category: 'backend', icon: '🐘', desc: 'Server-side scripting' },
    { id: 7, name: 'MySQL', category: 'backend', icon: '🗄️', desc: 'Database management' },
    { id: 8, name: 'Figma', category: 'design', icon: '🎯', desc: 'UI/UX design & prototyping' },
    { id: 9, name: 'Photoshop', category: 'design', icon: '🖼️', desc: 'Graphic design & editing' }
];

const projectsData = [
    {
        id: 1,
        title: 'Website E-Commerce',
        desc: 'Platform penjualan online dengan sistem pembayaran digital, keranjang belanja, dan manajemen produk.',
        tags: ['React', 'Node.js', 'MongoDB'],
        icon: '🛍️'
    },
    {
        id: 2,
        title: 'Aplikasi To-Do List',
        desc: 'Aplikasi manajemen tugas dengan fitur drag & drop, deadline, notifikasi, dan penyimpanan lokal.',
        tags: ['JavaScript', 'CSS', 'LocalStorage'],
        icon: '✅'
    },
    {
        id: 3,
        title: 'Company Profile',
        desc: 'Website profil perusahaan modern dengan animasi, responsive design, dan optimasi SEO.',
        tags: ['HTML5', 'CSS3', 'GSAP'],
        icon: '🏢'
    },
    {
        id: 4,
        title: 'Portfolio Website',
        desc: 'Website portofolio interaktif dengan filter skill, form contact, dan animasi smooth.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        icon: '👨‍💻'
    }
];

function showNotification(message, isError = false) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.style.background = isError 
        ? 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)'
        : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
}

function setActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        if (pageYOffset < 200) {
            current = 'home';
        }
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        document.querySelector('.nav-links').classList.remove('active');
        document.querySelector('.hamburger').classList.remove('active');
        
        const targetId = this.getAttribute('href');
        if (targetId === '#home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const targetSection = document.querySelector(targetId);
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

function renderSkills(category = 'all') {
    const container = document.getElementById('skillsContainer');
    container.innerHTML = '';
    
    let filteredSkills = [];
    if (category === 'all') {
        filteredSkills = skillsData;
    } else {
        filteredSkills = skillsData.filter(skill => skill.category === category);
    }
    
    filteredSkills.forEach(skill => {
        const skillCard = document.createElement('div');
        skillCard.className = 'skill-card';
        skillCard.onclick = () => showSkillDetail(skill);
        skillCard.innerHTML = `
            <div class="skill-icon">${skill.icon}</div>
            <h4>${skill.name}</h4>
            <p>${skill.desc}</p>
        `;
        container.appendChild(skillCard);
    });
}

function filterSkills(category) {

    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase().includes(category) || 
            (category === 'all' && btn.textContent === 'Semua')) {
            btn.classList.add('active');
        }
    });
    
    renderSkills(category);
    showNotification(`Menampilkan skill ${category === 'all' ? 'semua' : category}`);
}

function showSkillDetail(skill) {
    showNotification(`${skill.icon} ${skill.name}: ${skill.desc}`);
}

function renderProjects() {
    const container = document.getElementById('projectsContainer');
    container.innerHTML = '';
    
    projectsData.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.innerHTML = `
            <div class="project-icon">${project.icon}</div>
            <div class="project-content">
                <h3>${project.title}</h3>
                <p>${project.desc}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="project-tag">#${tag}</span>`).join('')}
                </div>
                <button class="btn-detail" onclick="showProjectDetail(${project.id})">
                    Lihat Detail
                </button>
            </div>
        `;
        container.appendChild(projectCard);
    });
}

function showProjectDetail(projectId) {
    const project = projectsData.find(p => p.id === projectId);
    showNotification(`📋 ${project.title}: ${project.desc}`);
}

function showProfileMessage() {
    showNotification('👋 Halo! Saya Adi M Akbar, senang berkenalan dengan Anda!');
}

function downloadCV() {
    showNotification('📄 Memulai download CV...');
    setTimeout(() => {
        showNotification('✅ CV berhasil di-download!...');
    }, 1500);
}

function contactMe() {
    showNotification('📞 Mengarahkan ke form contact...');
    setTimeout(() => {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    }, 500);
}

function copyText(text, type) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification(`✅ ${type} berhasil di-copy!`);
    }).catch(() => {
        showNotification('❌ Gagal copy teks', true);
    });
}

function openMap() {
    showNotification('📍 Membuka Google Maps Tasikmalaya... (Demo)');
}

function sendMessage() {
    const name = document.getElementById('name').value.trim();
}