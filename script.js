// ==================== WAIT FOR DOM TO LOAD ====================
document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== SMOOTH SCROLLING ====================
    // Untuk semua link navigasi yang mengarah ke section
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ==================== ACTIVE NAVIGATION HIGHLIGHT ====================
    function updateActiveNav() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('nav ul li a');
        
        let current = '';
        const scrollPosition = window.scrollY + 100; // Offset untuk sticky nav
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === current) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Panggil pertama kali

    // ==================== SCROLL REVEAL ANIMATION ====================
    const revealElements = document.querySelectorAll('.card, .skill-list span, .contact-box, .cert-card');
    
    function revealOnScroll() {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('revealed');
            }
        });
    }
    
    // Set delay untuk setiap skill item
    const skillItems = document.querySelectorAll('.skill-list span');
    skillItems.forEach((item, index) => {
        item.style.setProperty('--index', index);
    });
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Panggil pertama kali

    // ==================== TYPING ANIMATION FOR HERO ====================
    const heroTexts = [
        'Web Developer',
        'Data Analyst',
        'QA Engineer',
        'Information Systems Student'
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.querySelector('.hero h3');
    
    if (typingElement && heroTexts.length > 0) {
        function typeEffect() {
            const currentText = heroTexts[textIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }
            
            if (!isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                setTimeout(typeEffect, 2000);
                return;
            }
            
            if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % heroTexts.length;
                setTimeout(typeEffect, 500);
                return;
            }
            
            const speed = isDeleting ? 50 : 100;
            setTimeout(typeEffect, speed);
        }
        
        typeEffect();
    }

    // ==================== DARK MODE TOGGLE ====================
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    
    // Cek preferensi tersimpan di localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        if (darkModeToggle) darkModeToggle.textContent = '☀️';
    } else if (savedTheme === 'light') {
        body.classList.remove('dark-mode');
        if (darkModeToggle) darkModeToggle.textContent = '🌙';
    } else {
        // Cek preferensi sistem
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            body.classList.add('dark-mode');
            if (darkModeToggle) darkModeToggle.textContent = '☀️';
        }
    }
    
    // Fungsi toggle dark mode
    function toggleDarkMode() {
        if (body.classList.contains('dark-mode')) {
            body.classList.remove('dark-mode');
            if (darkModeToggle) darkModeToggle.textContent = '🌙';
            localStorage.setItem('theme', 'light');
            showNotification('☀️ Light mode activated', 'info');
        } else {
            body.classList.add('dark-mode');
            if (darkModeToggle) darkModeToggle.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
            showNotification('🌙 Dark mode activated', 'info');
        }
    }
    
    // Event listener untuk tombol dark mode
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }
    
    // Dengarkan perubahan preferensi sistem
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        const savedTheme = localStorage.getItem('theme');
        if (!savedTheme) {
            if (e.matches) {
                body.classList.add('dark-mode');
                if (darkModeToggle) darkModeToggle.textContent = '☀️';
            } else {
                body.classList.remove('dark-mode');
                if (darkModeToggle) darkModeToggle.textContent = '🌙';
            }
        }
    });

    // ==================== DOWNLOAD CV FUNCTION ====================
    const downloadBtn = document.querySelector('.btn-outline');
    if (downloadBtn && downloadBtn.getAttribute('href') === '#') {
        downloadBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Buat CV yang lebih lengkap
            const cvContent = `
                ELVANIA - Curriculum Vitae
                ================================
                
                INFORMATION SYSTEMS STUDENT
                Universitas Atma Jaya Yogyakarta
                
                KONTAK:
                📧 Email: elvania@email.com
                💻 GitHub: github.com/elvania01
                🔗 LinkedIn: linkedin.com/in/elvania
                
                SKILLS:
                • Web Development (HTML, CSS, JavaScript, React, Next.js)
                • Data Analysis (Python, SQL)
                • Software Quality Assurance
                • UI/UX Research
                • Database (PostgreSQL, MySQL)
                • Version Control (Git, GitHub)
                • Manajemen Proyek Sistem Informasi
                • SAP
                • Perencanaan Strategis Sistem Informasi
                • Manajemen Layanan Teknologi Informasi
                • Analisis Media Sosial
                
                PENGALAMAN PROYEK:
                1. Noona Florist - E-Commerce Florist
                   - Next.js, TypeScript, PostgreSQL
                   - Fitur Authentication, Wishlist, dan Cart
                   
                2. SPWO - POS PettyCash System
                   - Sistem Point of Sale untuk manajemen petty cash
                   - Fitur transaksi dan laporan keuangan
                   
                3. UX Research - TikTok & YouTube
                   - Evaluasi pengalaman pengguna menggunakan metode UEQ
                
                PENDIDIKAN:
                • S1 Sistem Informasi - Universitas Atma Jaya Yogyakarta (2023 - Sekarang)
                
                BAHASA:
                • Indonesia (Native)
                • English (Professional Working Proficiency)
                
                SERTIFIKAT:
                • Web Development Bootcamp
                • Data Science Fundamentals
                • Software Testing & QA
            `;
            
            const blob = new Blob([cvContent], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Elvania_CV.pdf';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            showNotification('✅ CV downloaded successfully!', 'success');
        });
    }

    // ==================== NOTIFICATION SYSTEM ====================
    function showNotification(message, type = 'success') {
        // Hapus notifikasi yang sudah ada
        const existingNotif = document.querySelector('.notification');
        if (existingNotif) {
            existingNotif.remove();
        }
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        document.body.appendChild(notification);
        
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }

    // ==================== BACK TO TOP BUTTON ====================
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '↑';
    backToTop.className = 'back-to-top';
    backToTop.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTop);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.style.display = 'flex';
        } else {
            backToTop.style.display = 'none';
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ==================== PROJECT CARD INTERACTION ====================
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Jangan trigger jika klik pada link atau button di dalam card
            if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') return;
            
            const title = this.querySelector('h3').textContent;
            showNotification(`🔗 Opening project: ${title}`, 'info');
        });
    });

    // ==================== SKILLS SEARCH/FILTER ====================
    const skillsSection = document.querySelector('#skills');
    if (skillsSection) {
        // Cek apakah search input sudah ada, jika belum buat
        let searchInput = document.querySelector('.skill-search');
        if (!searchInput) {
            searchInput = document.createElement('input');
            searchInput.type = 'text';
            searchInput.placeholder = '🔍 Search skills...';
            searchInput.className = 'skill-search';
            
            const skillsTitle = skillsSection.querySelector('h2');
            skillsTitle.insertAdjacentElement('afterend', searchInput);
        }
        
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            const skillSpans = document.querySelectorAll('.skill-list span');
            let visibleCount = 0;
            
            skillSpans.forEach(skill => {
                const skillText = skill.textContent.toLowerCase();
                if (searchTerm === '' || skillText.includes(searchTerm)) {
                    skill.style.display = 'inline-block';
                    skill.style.opacity = '1';
                    visibleCount++;
                } else {
                    skill.style.display = 'none';
                }
            });
            
            // Tampilkan pesan jika tidak ada hasil
            let noResultMsg = document.querySelector('.no-skill-result');
            if (visibleCount === 0 && searchTerm !== '') {
                if (!noResultMsg) {
                    noResultMsg = document.createElement('p');
                    noResultMsg.className = 'no-skill-result';
                    noResultMsg.style.textAlign = 'center';
                    noResultMsg.style.color = '#64748b';
                    noResultMsg.style.marginTop = '20px';
                    skillsSection.appendChild(noResultMsg);
                }
                noResultMsg.textContent = `No skills found for "${searchTerm}"`;
            } else if (noResultMsg) {
                noResultMsg.remove();
            }
        });
    }

    // ==================== CONTACT FORM ====================
    const contactBox = document.querySelector('.contact-box');
    if (contactBox) {
        // Cek apakah form sudah ada, jika belum buat
        let contactForm = document.querySelector('.contact-form');
        if (!contactForm) {
            contactForm = document.createElement('form');
            contactForm.className = 'contact-form';
            contactForm.innerHTML = `
                <h3 style="margin-bottom: 20px;">📨 Send me a message</h3>
                <input type="text" placeholder="Your Name" required>
                <input type="email" placeholder="Your Email" required>
                <textarea placeholder="Your Message" rows="4" required></textarea>
                <button type="submit" class="btn">Send Message ✉️</button>
            `;
            contactBox.appendChild(contactForm);
        }
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;
            
            // Simulasi pengiriman pesan
            console.log('Message from:', name, 'Email:', email, 'Message:', message);
            showNotification(`✨ Thank you ${name}! Message sent successfully. I'll reply soon!`, 'success');
            this.reset();
        });
    }

    // ==================== PARALLAX EFFECT FOR HERO ====================
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
        });
    }

    // ==================== ANIMATE SKILLS ON HOVER ====================
    const skillSpans = document.querySelectorAll('.skill-list span');
    skillSpans.forEach(skill => {
        skill.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
        });
        
        skill.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // ==================== PRELOAD IMAGES ====================
    function preloadImages() {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            const src = img.getAttribute('src');
            if (src && !src.startsWith('data:') && !src.startsWith('http://via.placeholder.com')) {
                const preloadImg = new Image();
                preloadImg.src = src;
            }
        });
    }
    preloadImages();

    // ==================== HANDLE EXTERNAL LINKS ====================
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', function() {
            const projectName = this.closest('.card')?.querySelector('h3')?.textContent || 'External link';
            showNotification(`🔗 Opening ${projectName} in new tab`, 'info');
        });
    });

    // ==================== SCROLL PROGRESS BAR ====================
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #2563eb, #60a5fa);
        z-index: 1001;
        transition: width 0.1s;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });

    // ==================== CERTIFICATE MODAL ====================
    // Buat modal untuk preview sertifikat
    const modal = document.createElement('div');
    modal.className = 'cert-modal';
    modal.innerHTML = `
        <span class="close-modal">&times;</span>
        <img class="modal-image" src="" alt="Certificate Preview">
    `;
    document.body.appendChild(modal);
    
    const modalImg = modal.querySelector('.modal-image');
    const closeModal = modal.querySelector('.close-modal');
    
    // Fungsi untuk membuka modal
    function openModal(imgSrc) {
        modal.style.display = 'block';
        modalImg.src = imgSrc;
        document.body.style.overflow = 'hidden'; // Nonaktifkan scroll
    }
    
    // Fungsi untuk menutup modal
    function closeModalFunc() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Aktifkan scroll kembali
    }
    
    // Event listener untuk semua link sertifikat
    document.querySelectorAll('.cert-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const imgSrc = this.getAttribute('href');
            openModal(imgSrc);
        });
    });
    
    // Event listener untuk card sertifikat (klik gambar juga bisa buka modal)
    document.querySelectorAll('.cert-card').forEach(card => {
        const img = card.querySelector('img');
        const link = card.querySelector('.cert-link');
        
        if (img) {
            img.addEventListener('click', function() {
                const imgSrc = this.getAttribute('src');
                openModal(imgSrc);
            });
        }
    });
    
    // Tutup modal dengan tombol close
    if (closeModal) {
        closeModal.addEventListener('click', closeModalFunc);
    }
    
    // Tutup modal dengan klik di luar gambar
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModalFunc();
        }
    });
    
    // Tutup modal dengan tombol ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModalFunc();
        }
    });

    // ==================== CONSOLE GREETING ====================
    console.log('%c✨ Welcome to Elvania Portfolio ✨', 'color: #2563eb; font-size: 16px; font-weight: bold;');
    console.log('%cThanks for visiting! Feel free to explore the projects.', 'color: #64748b; font-size: 12px;');
    console.log('%c📧 Contact: elvania@email.com', 'color: #2563eb; font-size: 12px;');

    // ==================== ADD YEAR TO FOOTER ====================
    const footer = document.querySelector('footer p');
    if (footer) {
        const currentYear = new Date().getFullYear();
        footer.innerHTML = footer.innerHTML.replace('2026', currentYear);
    }

});