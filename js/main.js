// main.js
document.addEventListener('DOMContentLoaded', function () {
    // Initialize 3D elements
    init3DElements();

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function () {
        const navbar = document.querySelector('.navbar');
        const backToTop = document.getElementById('back-to-top');

        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 300) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });

    // Animate elements on scroll
    const animateOnScroll = function () {
        const elements = document.querySelectorAll('.fade-in-up');

        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementPosition < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on page load

    // Initialize skill bars animation
    animateSkillBars();

    // Initialize VanillaTilt for service cards
    VanillaTilt.init(document.querySelectorAll(".service-card"), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
    });

    // Load portfolio items
    loadPortfolioItems();
});

function init3DElements() {
    // Hero section 3D element
    const hero3D = document.getElementById('hero-image-3d');
    if (hero3D) {
        // Create a simple 3D effect with CSS transforms on mousemove
        hero3D.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            hero3D.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });

        hero3D.addEventListener('mouseenter', () => {
            hero3D.style.transition = 'none';
        });

        hero3D.addEventListener('mouseleave', () => {
            hero3D.style.transition = 'transform 0.5s ease';
            hero3D.style.transform = 'rotateY(0deg) rotateX(0deg)';
        });
    }

    // About section 3D element
    const about3D = document.getElementById('about-image-3d');
    if (about3D) {
        about3D.addEventListener('mousemove', (e) => {
            const rect = about3D.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const angleX = (y - centerY) / 20;
            const angleY = (centerX - x) / 20;

            about3D.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg)`;
        });

        about3D.addEventListener('mouseleave', () => {
            about3D.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    }
}

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-level');

    skillBars.forEach(bar => {
        const level = bar.getAttribute('data-level');
        bar.style.width = `${level}%`;
    });
}

function loadPortfolioItems() {
    const portfolioGrid = document.querySelector('.portfolio-grid');
    if (!portfolioGrid) return;

    // In a real scenario, you would fetch this data from an API
    const portfolioItems = [
        {
            title: "E-commerce Website",
            category: "Web Design",
            image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80"
        },
        {
            title: "Mobile App UI",
            category: "UI/UX Design",
            image: "https://images.unsplash.com/photo-1611267254323-4db7b39c732c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80"
        },
        {
            title: "Dashboard Design",
            category: "Web Design",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80"
        },
        {
            title: "Brand Identity",
            category: "Graphic Design",
            image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80"
        },
        {
            title: "Web Application",
            category: "Web Development",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80"
        },
        {
            title: "Social Media Campaign",
            category: "Marketing",
            image: "https://images.unsplash.com/photo-1579389083078-4e7018379f7e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80"
        }
    ];
    portfolioItems.forEach((item, index) => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item fade-in-up';
        portfolioItem.style.animationDelay = `${index * 0.1}s`;

        portfolioItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="portfolio-img">
            <div class="portfolio-overlay">
                <h3>${item.title}</h3>
                <p>${item.category}</p>
                <a href="#" class="button mt-3">View Project</a>
            </div>
        `;

        portfolioGrid.appendChild(portfolioItem);
    });
}

// Contact form handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Here you would typically send the data to a server
        console.log('Form submitted:', { name, email, message });

        // Show success message
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}