/* Danish Rashid Portfolio - Main Scripts */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Loading Preloader Animation
    // ==========================================
    const preloader = document.getElementById('preloader');
    const loaderBar = document.querySelector('.loader-bar');
    const loaderPercentage = document.querySelector('.loader-percentage');
    const loaderStatus = document.querySelector('.loader-status');
    
    let loadedPercent = 0;
    document.body.classList.add('no-scroll');
    
    const loadSteps = [
        { pct: 20, status: "Initializing 3D Universe..." },
        { pct: 45, status: "Loading WebGL Canvas..." },
        { pct: 70, status: "Configuring Spatial Particles..." },
        { pct: 90, status: "Syncing AI Speech Synthesis..." },
        { pct: 100, status: "Welcome to Danish's Workspace" }
    ];
    
    let stepIndex = 0;
    const loaderInterval = setInterval(() => {
        if (loadedPercent < 100) {
            loadedPercent += Math.floor(Math.random() * 5) + 2;
            if (loadedPercent > 100) loadedPercent = 100;
            
            loaderBar.style.width = `${loadedPercent}%`;
            loaderPercentage.textContent = `${loadedPercent}%`;
            
            // Update status text based on milestones
            if (stepIndex < loadSteps.length && loadedPercent >= loadSteps[stepIndex].pct) {
                loaderStatus.textContent = loadSteps[stepIndex].status;
                stepIndex++;
            }
        } else {
            clearInterval(loaderInterval);
            setTimeout(() => {
                preloader.classList.add('fade-out');
                document.body.classList.remove('no-scroll');
                
                // Initialize AOS
                AOS.init({
                    duration: 1000,
                    once: true,
                    mirror: false
                });
                
                // Trigger skills progress bar animations once loading finishes
                animateSkillsOnLoad();
            }, 600);
        }
    }, 50);

    // ==========================================
    // 2. Custom Cursor Trail & Glow
    // ==========================================
    const cursorDot = document.querySelector('.custom-cursor');
    const cursorGlow = document.querySelector('.cursor-glow');
    
    document.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;
        
        // Immediate position for center dot
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;
        
        // Smooth lag/lerp effect for outer glow circle using GSAP
        gsap.to(cursorGlow, {
            x: posX,
            y: posY,
            duration: 0.15,
            ease: "power2.out"
        });
    });
    
    // Add hover states for cursor
    const clickables = document.querySelectorAll('a, button, input, textarea, select, .btn, .project-card, .nav-link');
    clickables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('hovering-clickable');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('hovering-clickable');
        });
    });

    // ==========================================
    // 3. Scroll Progress Indicator & Header Glow & Mobile Auto-Close
    // ==========================================
    const scrollProgressBar = document.querySelector('.scroll-progress-bar');
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link:not(.dropdown-toggle)');
    const menuCollapse = document.getElementById('navbarNav');
    let bsCollapse = null;
    
    if (menuCollapse && typeof bootstrap !== 'undefined') {
        bsCollapse = new bootstrap.Collapse(menuCollapse, { toggle: false });
    }
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolledPct = (window.scrollY / windowHeight) * 100;
        scrollProgressBar.style.width = `${scrolledPct}%`;
        
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 992 && menuCollapse && menuCollapse.classList.contains('show') && bsCollapse) {
                bsCollapse.hide();
            }
        });
    });

    // ==========================================
    // 4. Hero Section Typing Effect
    // ==========================================
    const typingElement = document.querySelector('.typing-text');
    const roles = ["Full Stack Developer", "AI Learner", "Frontend Designer", "JavaScript Developer"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // faster deletion
        } else {
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 150; // standard typing
        }
        
        if (!isDeleting && charIndex === currentRole.length) {
            typingSpeed = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before typing next
        }
        
        setTimeout(type, typingSpeed);
    }
    
    // Start typing cycle
    setTimeout(type, 1000);

    // ==========================================
    // 5. Three.js Background Rendering
    // ==========================================
    let scene, camera, renderer, starGeometry, stars, torusKnot;
    
    function initThreeJS() {
        const canvas = document.getElementById('canvas-3d');
        if (!canvas) return;
        
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 8;
        
        renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        
        // Add subtle lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
        scene.add(ambientLight);
        
        const pointLight1 = new THREE.PointLight(0x8b5cf6, 2, 50); // Purple light
        pointLight1.position.set(5, 5, 5);
        scene.add(pointLight1);
        
        const pointLight2 = new THREE.PointLight(0x06b6d4, 2, 50); // Cyan light
        pointLight2.position.set(-5, -5, 5);
        scene.add(pointLight2);
        
        // 1. Particle field stars
        const particleCount = 1200;
        starGeometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        
        const purpleColor = new THREE.Color('#8b5cf6');
        const cyanColor = new THREE.Color('#06b6d4');
        
        for (let i = 0; i < particleCount * 3; i += 3) {
            // Random points in sphere
            positions[i] = (Math.random() - 0.5) * 30;
            positions[i+1] = (Math.random() - 0.5) * 30;
            positions[i+2] = (Math.random() - 0.5) * 30;
            
            // Mix colors
            const mixColor = Math.random() > 0.5 ? purpleColor : cyanColor;
            colors[i] = mixColor.r;
            colors[i+1] = mixColor.g;
            colors[i+2] = mixColor.b;
        }
        
        starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const starMaterial = new THREE.PointsMaterial({
            size: 0.05,
            vertexColors: true,
            transparent: true,
            opacity: 0.7,
            depthWrite: false
        });
        
        stars = new THREE.Points(starGeometry, starMaterial);
        scene.add(stars);
        
        // 2. Center floating Torus Knot geometry
        const torusGeometry = new THREE.TorusKnotGeometry(2, 0.4, 120, 16);
        const torusMaterial = new THREE.MeshPhongMaterial({
            color: 0x111122,
            emissive: 0x110729,
            specular: 0x8b5cf6,
            shininess: 100,
            wireframe: true,
            transparent: true,
            opacity: 0.15
        });
        
        torusKnot = new THREE.Mesh(torusGeometry, torusMaterial);
        torusKnot.position.x = 2; // offset to fit design layout
        scene.add(torusKnot);
        
        // Mouse interact parameters
        let mouseX = 0, mouseY = 0;
        document.addEventListener('mousemove', (event) => {
            mouseX = (event.clientX - window.innerWidth / 2) / 1000;
            mouseY = (event.clientY - window.innerHeight / 2) / 1000;
        });
        
        // Animation Loop
        const animate = () => {
            requestAnimationFrame(animate);
            
            // Rotate shape
            if (torusKnot) {
                torusKnot.rotation.x += 0.002;
                torusKnot.rotation.y += 0.003;
                
                // Tilt shape based on mouse
                torusKnot.rotation.x += (mouseY * 0.05 - torusKnot.rotation.x) * 0.05;
                torusKnot.rotation.y += (mouseX * 0.05 - torusKnot.rotation.y) * 0.05;
            }
            
            // Rotate particle constellation
            if (stars) {
                stars.rotation.y += 0.0005;
                stars.rotation.x += 0.0002;
                
                // Interaction drift
                stars.rotation.y += (mouseX * 0.01 - stars.rotation.y) * 0.05;
                stars.rotation.x += (mouseY * 0.01 - stars.rotation.x) * 0.05;
            }
            
            // Slowly drift camera coordinates
            camera.position.x += (mouseX - camera.position.x) * 0.05;
            camera.position.y += (-mouseY - camera.position.y) * 0.05;
            camera.lookAt(scene.position);
            
            renderer.render(scene, camera);
        };
        
        animate();
        
        // Handle resizing
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }
    
    initThreeJS();

    // ==========================================
    // 6. Speaking AI Avatar System
    // ==========================================
    const speakBtn = document.getElementById('btn-speak-intro');
    const avatarCard = document.querySelector('.avatar-speaker-card');
    const speakWave = document.querySelector('.speaking-wave-container');
    const speechSubtitles = document.getElementById('speech-subtitles');
    
    let isSpeaking = false;
    let synth = window.speechSynthesis;
    let utterance = null;
    
    // Subtitles array synced with timing (approximate timestamps)
    const subtitlesData = [
        { time: 0, text: "Hi, I am Danish Rashid!" },
        { time: 2000, text: "A passionate Full Stack Developer and AI Enthusiast." },
        { time: 5500, text: "Welcome to my premium personal portfolio website." },
        { time: 9000, text: "I build smart web apps and AI-powered interfaces." },
        { time: 12500, text: "Feel free to explore my projects or contact me to collaborate!" }
    ];
    
    let subtitleTimer = null;
    
    function playSubtitles() {
        let startTime = Date.now();
        
        function updateSubtitles() {
            if (!isSpeaking) return;
            
            let elapsed = Date.now() - startTime;
            let currentText = subtitlesData[0].text;
            
            for (let i = 0; i < subtitlesData.length; i++) {
                if (elapsed >= subtitlesData[i].time) {
                    currentText = subtitlesData[i].text;
                }
            }
            
            speechSubtitles.textContent = currentText;
            
            if (elapsed < 16000) { // Limit duration of updates
                subtitleTimer = setTimeout(updateSubtitles, 100);
            }
        }
        
        updateSubtitles();
    }
    
    function speakIntro() {
        if (!synth) {
            alert("Your browser does not support Web Speech API. Try Chrome or Edge.");
            return;
        }
        
        if (isSpeaking) {
            // Toggle off
            synth.cancel();
            resetSpeechState();
            return;
        }
        
        isSpeaking = true;
        avatarCard.classList.add('speaking');
        speakWave.classList.remove('d-none');
        speakWave.classList.add('d-flex');
        
        speakBtn.classList.add('active');
        speakBtn.innerHTML = `<span class='play-icon'><i class='fa-solid fa-stop me-2'></i></span><span class='play-text'>Stop Speech</span>`;
        
        const introText = "Hi, I am Danish Rashid! A passionate Full Stack Developer and AI Enthusiast. Welcome to my premium personal portfolio website. I build smart web applications and AI-powered interfaces. Feel free to explore my projects or contact me to collaborate!";
        utterance = new SpeechSynthesisUtterance(introText);
        
        // Look for premium voices
        const voices = synth.getVoices();
        let selectedVoice = voices.find(voice => voice.lang.includes('en-US') && voice.name.includes('Google'));
        if (!selectedVoice) {
            selectedVoice = voices.find(voice => voice.lang.startsWith('en'));
        }
        if (selectedVoice) {
            utterance.voice = selectedVoice;
        }
        
        utterance.rate = 0.95;
        utterance.pitch = 1.0;
        
        utterance.onend = () => {
            resetSpeechState();
        };
        
        utterance.onerror = () => {
            resetSpeechState();
        };
        
        // Start speech and subtitle tracking
        synth.speak(utterance);
        playSubtitles();
    }
    
    function resetSpeechState() {
        isSpeaking = false;
        if (avatarCard) avatarCard.classList.remove('speaking');
        if (speakWave) {
            speakWave.classList.add('d-none');
            speakWave.classList.remove('d-flex');
        }
        if (speakBtn) {
            speakBtn.classList.remove('active');
            speakBtn.innerHTML = `<span class='play-icon'><i class='fa-solid fa-play me-2'></i></span><span class='play-text'>Hear My Intro</span>`;
        }
        if (speechSubtitles) {
            speechSubtitles.textContent = "Click play to hear me introduce myself!";
        }
        if (subtitleTimer) {
            clearTimeout(subtitleTimer);
        }
    }
    
    if (speakBtn) {
        speakBtn.addEventListener('click', speakIntro);
    }
    
    // Cancel voices on page exit
    window.addEventListener('beforeunload', () => {
        if (synth) synth.cancel();
    });

    // ==========================================
    // 7. Dynamic Project Cards & Filters & Search
    // ==========================================
    const projectsGrid = document.getElementById('projects-grid');
    const projectsLoader = document.getElementById('projects-loader');
    const searchInput = document.getElementById('project-search');
    const filterBtns = document.querySelectorAll('.btn-filter');
    const prevPageBtn = document.getElementById('btn-prev-page');
    const nextPageBtn = document.getElementById('btn-next-page');
    const pageIndicator = document.getElementById('project-page-indicator');
    
    let allProjects = [];
    let filteredProjects = [];
    let currentPage = 1;
    const itemsPerPage = 6;
    
    // High-fidelity local fallback projects
    const fallbackProjects = [
        {
            name: "Premium E-Commerce Platform",
            description: "A complete online shop application integrating payment gateways, order trackers, automated catalog listings, and detailed analytics panel.",
            tech: ["Laravel", "PHP", "MySQL", "Bootstrap", "REST APIs"],
            github: "https://github.com/danishalipny-pixel",
            demo: "https://app.netlify.com/teams/danish-ali-pny/projects",
            image: "assets/images/proj_placeholder.jpg"
        },
        {
            name: "Neural Network Classification Tool",
            description: "Interactive browser model using TensorFlow to classify images and textual inputs, visualising weights and decision models directly in real-time.",
            tech: ["Python", "TensorFlow", "React", "Next.js", "AI Tools"],
            github: "https://github.com/danishalipny-pixel",
            demo: "https://app.netlify.com/teams/danish-ali-pny/projects",
            image: "assets/images/proj_placeholder.jpg"
        },
        {
            name: "AI Prompt Engineering Studio",
            description: "A workspace for writing, saving, testing, and optimizing LLM prompt layouts with automated API performance comparisons.",
            tech: ["React", "JavaScript", "Tailwind", "ChatGPT", "Node.js"],
            github: "https://github.com/danishalipny-pixel",
            demo: "https://app.netlify.com/teams/danish-ali-pny/projects",
            image: "assets/images/proj_placeholder.jpg"
        },
        {
            name: "Creative Studio Agency Showcase",
            description: "Award-winning design portal focusing on smooth mouse-follow trails, dynamic glass panels, and interactive horizontal timeline scrolling.",
            tech: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "GSAP"],
            github: "https://github.com/danishalipny-pixel",
            demo: "https://app.netlify.com/teams/danish-ali-pny/projects",
            image: "assets/images/proj_placeholder.jpg"
        },
        {
            name: "Smart Budget Analytics Tracker",
            description: "Database app with Laravel tracking personal assets, categorizing receipts, and generating interactive breakdown graphics.",
            tech: ["Laravel", "PHP", "MySQL", "React", "Bootstrap"],
            github: "https://github.com/danishalipny-pixel",
            demo: "https://app.netlify.com/teams/danish-ali-pny/projects",
            image: "assets/images/proj_placeholder.jpg"
        },
        {
            name: "Automated Data Processing Pipeline",
            description: "A Python pipeline running data cleaning operations, statistical evaluations, and auto-exporting formatted tables and reports.",
            tech: ["Python", "Machine Learning", "Data Science", "Pandas"],
            github: "https://github.com/danishalipny-pixel",
            demo: "https://app.netlify.com/teams/danish-ali-pny/projects",
            image: "assets/images/proj_placeholder.jpg"
        }
    ];

    async function fetchGitHubProjects() {
        if (!projectsGrid) return;
        
        projectsLoader.classList.remove('d-none');
        projectsGrid.innerHTML = '';
        
        try {
            const response = await fetch('https://api.github.com/users/danishalipny-pixel/repos?sort=updated&per_page=30');
            if (!response.ok) throw new Error("API rate limit or connection issue.");
            
            const repos = await response.ok ? await response.json() : [];
            
            if (repos.length > 0) {
                allProjects = repos.map(repo => {
                    // Extract or map tech languages
                    let techTags = [];
                    if (repo.language) techTags.push(repo.language);
                    
                    // Add some tags based on description keywords
                    const desc = (repo.description || "").toLowerCase();
                    if (desc.includes("react") || desc.includes("next")) techTags.push("React");
                    if (desc.includes("laravel") || desc.includes("php")) techTags.push("Laravel");
                    if (desc.includes("python") || desc.includes("machine") || desc.includes("ai")) techTags.push("AI/Python");
                    if (desc.includes("css") || desc.includes("html") || desc.includes("bootstrap")) techTags.push("Frontend");
                    
                    // Remove duplicates
                    techTags = [...new Set(techTags)];
                    if (techTags.length === 0) techTags = ["HTML5", "CSS3", "JavaScript"];
                    
                    return {
                        name: repo.name.replace(/-/g, ' ').replace(/_/g, ' '),
                        description: repo.description || "A custom development project in Danish's portfolio repository.",
                        tech: techTags,
                        github: repo.html_url,
                        demo: repo.homepage || "https://app.netlify.com/teams/danish-ali-pny/projects",
                        image: "assets/images/proj_placeholder.jpg"
                    };
                });
                
                // Merge with fallbacks if repositories are limited
                if (allProjects.length < 3) {
                    allProjects = [...allProjects, ...fallbackProjects];
                }
            } else {
                allProjects = fallbackProjects;
            }
        } catch (error) {
            console.warn("GitHub fetch error. Using local premium fallback projects.", error);
            allProjects = fallbackProjects;
        } finally {
            projectsLoader.classList.add('d-none');
            filteredProjects = [...allProjects];
            renderProjects();
        }
    }
    
    function renderProjects() {
        projectsGrid.innerHTML = '';
        
        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        const paginatedItems = filteredProjects.slice(start, end);
        
        if (paginatedItems.length === 0) {
            projectsGrid.innerHTML = `
                <div class="col-12 text-center py-5">
                    <p class="text-muted">No projects found matching the criteria.</p>
                </div>
            `;
            updatePaginationControls();
            return;
        }
        
        paginatedItems.forEach((proj, idx) => {
            const tagsHTML = proj.tech.map(t => `<span class="tag-badge">${t}</span>`).join(' ');
            
            const cardHTML = `
                <div class="col" data-aos="fade-up" data-aos-delay="${idx * 100}">
                    <div class="project-card glass-panel h-100" data-project-index="${start + idx}">
                        <div class="project-img-wrapper">
                            <img src="${proj.image}" alt="${proj.name}" class="project-img" loading="lazy">
                            <div class="project-card-glow"></div>
                        </div>
                        <div class="project-info-body d-flex flex-column justify-content-between">
                            <div>
                                <div class="project-tags">${tagsHTML}</div>
                                <h4 class="project-title">${proj.name}</h4>
                                <p class="project-desc-short">${proj.description}</p>
                            </div>
                            <div class="project-btn-group">
                                <a href="${proj.github}" target="_blank" class="btn btn-outline-neon btn-sm w-50" onclick="event.stopPropagation()"><i class="fa-brands fa-github me-1"></i>GitHub</a>
                                <a href="${proj.demo}" target="_blank" class="btn btn-primary-neon btn-sm w-50" onclick="event.stopPropagation()"><i class="fa-solid fa-arrow-up-right-from-square me-1"></i>Demo</a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            projectsGrid.insertAdjacentHTML('beforeend', cardHTML);
        });
        
        // Add click listener to cards to trigger Modal
        const cards = document.querySelectorAll('.project-card');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const projIdx = parseInt(card.getAttribute('data-project-index'));
                openProjectModal(filteredProjects[projIdx]);
            });
        });
        
        // Bind cursor hover tracking to newly generated elements
        const cardsGroup = document.querySelectorAll('.project-card, .project-btn-group a');
        cardsGroup.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('hovering-clickable'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('hovering-clickable'));
        });
        
        updatePaginationControls();
    }
    
    function updatePaginationControls() {
        const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
        
        pageIndicator.textContent = `Page ${currentPage} of ${totalPages || 1}`;
        
        prevPageBtn.disabled = currentPage === 1;
        nextPageBtn.disabled = currentPage === totalPages || totalPages === 0;
    }
    
    function filterAndSearchProjects() {
        const query = searchInput.value.toLowerCase();
        const activeTab = document.querySelector('.btn-filter.active').getAttribute('data-filter');
        
        filteredProjects = allProjects.filter(proj => {
            const matchesSearch = proj.name.toLowerCase().includes(query) || proj.description.toLowerCase().includes(query);
            
            if (activeTab === 'all') return matchesSearch;
            
            // Check mapping for active filter tab categories
            const matchesFilter = proj.tech.some(tag => {
                const t = tag.toLowerCase();
                if (activeTab === 'html-css' && (t.includes('html') || t.includes('css') || t.includes('bootstrap') || t.includes('tailwind') || t.includes('frontend'))) return true;
                if (activeTab === 'javascript' && (t.includes('javascript') || t.includes('js') || t.includes('es6'))) return true;
                if (activeTab === 'react' && (t.includes('react') || t.includes('next'))) return true;
                if (activeTab === 'laravel-php' && (t.includes('laravel') || t.includes('php'))) return true;
                if (activeTab === 'ai-python' && (t.includes('python') || t.includes('tensor') || t.includes('learning') || t.includes('ai') || t.includes('prompt') || t.includes('chatgpt') || t.includes('machine'))) return true;
                return false;
            });
            
            return matchesSearch && matchesFilter;
        });
        
        currentPage = 1;
        renderProjects();
    }
    
    // Search listener
    if (searchInput) {
        searchInput.addEventListener('input', filterAndSearchProjects);
    }
    
    // Filters selector
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterAndSearchProjects();
        });
    });
    
    // Nav buttons pagination
    if (prevPageBtn && nextPageBtn) {
        prevPageBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderProjects();
                document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
            }
        });
        
        nextPageBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                renderProjects();
                document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Project Modal display binders
    function openProjectModal(project) {
        const modal = new bootstrap.Modal(document.getElementById('project-detail-modal'));
        
        document.getElementById('modal-project-img').src = project.image;
        document.getElementById('modal-project-img').alt = project.name;
        document.getElementById('modal-project-name').textContent = project.name;
        document.getElementById('modal-project-desc').textContent = project.description;
        
        const tagsContainer = document.querySelector('.modal-project-tags');
        tagsContainer.innerHTML = project.tech.map(t => `<span class="tag-badge">${t}</span>`).join(' ');
        
        document.getElementById('modal-btn-github').href = project.github;
        document.getElementById('modal-btn-demo').href = project.demo;
        
        modal.show();
    }
    
    fetchGitHubProjects();

    // ==========================================
    // 8. Skills Category Tabs & Progress Bars
    // ==========================================
    const skillTabBtns = document.querySelectorAll('.btn-tab');
    const skillPanels = document.querySelectorAll('.skills-panel');
    
    skillTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            skillTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const targetId = btn.getAttribute('data-target');
            skillPanels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === targetId) {
                    panel.classList.add('active');
                    // Reset and re-animate fills for this tab
                    animatePanelProgress(panel);
                }
            });
        });
    });
    
    function animatePanelProgress(panel) {
        const progressFills = panel.querySelectorAll('.skill-progress-fill');
        progressFills.forEach(fill => {
            fill.style.width = '0%';
            // slight delay to register reset before transition
            setTimeout(() => {
                const targetPct = fill.closest('.skill-card').querySelector('.skill-pct').textContent;
                fill.style.width = targetPct;
            }, 50);
        });
    }
    
    function animateSkillsOnLoad() {
        const activePanel = document.querySelector('.skills-panel.active');
        if (activePanel) {
            animatePanelProgress(activePanel);
        }
    }

    // ==========================================
    // 9. Intersection Observer for Stats Counters
    // ==========================================
    const statsSection = document.getElementById('statistics');
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;
    
    if (statsSection && statNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    countersAnimated = true;
                    statNumbers.forEach(num => {
                        const target = parseInt(num.getAttribute('data-target'));
                        const duration = 2000; // 2 seconds
                        const stepTime = 30;
                        const increment = target / (duration / stepTime);
                        let current = 0;
                        
                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= target) {
                                num.textContent = target;
                                clearInterval(timer);
                            } else {
                                num.textContent = Math.floor(current);
                            }
                        }, stepTime);
                    });
                }
            });
        }, { threshold: 0.2 });
        
        statsObserver.observe(statsSection);
    }

    // ==========================================
    // 10. Contact Form Submit & Validation
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const formAlert = document.getElementById('form-alert');
    const formAlertCol = formAlert ? formAlert.closest('.col-12') : null;
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Grab inputs
            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const subjectInput = document.getElementById('form-subject');
            const messageInput = document.getElementById('form-message');
            
            let isValid = true;
            
            // Helper validator displayer
            function setFieldStatus(input, status) {
                const group = input.closest('.form-group');
                if (status === 'error') {
                    group.classList.remove('has-success');
                    group.classList.add('has-error');
                } else if (status === 'success') {
                    group.classList.remove('has-error');
                    group.classList.add('has-success');
                } else {
                    group.classList.remove('has-error', 'has-success');
                }
            }
            
            // Validate name
            if (nameInput.value.trim().length < 3) {
                setFieldStatus(nameInput, 'error');
                isValid = false;
            } else {
                setFieldStatus(nameInput, 'success');
            }
            
            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                setFieldStatus(emailInput, 'error');
                isValid = false;
            } else {
                setFieldStatus(emailInput, 'success');
            }
            
            // Validate subject
            if (subjectInput.value.trim().length < 4) {
                setFieldStatus(subjectInput, 'error');
                isValid = false;
            } else {
                setFieldStatus(subjectInput, 'success');
            }
            
            // Validate message
            if (messageInput.value.trim().length < 10) {
                setFieldStatus(messageInput, 'error');
                isValid = false;
            } else {
                setFieldStatus(messageInput, 'success');
            }
            
            if (isValid) {
                // Success dispatch simulated logic
                formAlertCol.classList.remove('d-none');
                formAlert.className = 'alert alert-success border-0 glass-panel p-3 text-center';
                formAlert.innerHTML = `<i class='fa-solid fa-circle-check text-success me-2'></i>Message sent successfully! Danish will respond shortly.`;
                
                // Trigger button ripple feedback or alert fade
                contactForm.reset();
                setTimeout(() => {
                    setFieldStatus(nameInput, 'reset');
                    setFieldStatus(emailInput, 'reset');
                    setFieldStatus(subjectInput, 'reset');
                    setFieldStatus(messageInput, 'reset');
                }, 100);
                
                // Hide alert after 5 seconds
                setTimeout(() => {
                    formAlertCol.classList.add('d-none');
                }, 5000);
            } else {
                // Form entry error feedback display
                formAlertCol.classList.remove('d-none');
                formAlert.className = 'alert alert-danger border-0 glass-panel p-3 text-center';
                formAlert.innerHTML = `<i class='fa-solid fa-circle-exclamation text-danger me-2'></i>Please complete all fields with valid information.`;
            }
        });
        
        // Remove error states on focus / keyup input
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                const group = input.closest('.form-group');
                group.classList.remove('has-error');
            });
        });
    }

    // ==========================================
    // 11. Ripple Feedback Animations on Click
    // ==========================================
    const rippleButtons = document.querySelectorAll('.btn-ripple');
    
    rippleButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const x = e.clientX - e.target.getBoundingClientRect().left;
            const y = e.clientY - e.target.getBoundingClientRect().top;
            
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

});
