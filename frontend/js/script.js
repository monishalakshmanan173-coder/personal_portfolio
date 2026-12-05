// ===================================
// PERSONAL PORTFOLIO JAVASCRIPT
// ===================================

const isLocalFrontend =
    window.location.protocol === 'file:' ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';

const API_BASE_URL = isLocalFrontend
    ? 'http://localhost:5000'
    : 'https://personal-portfolio-bend-dwnadzx19-monisha15.vercel.app';


// 1. Smooth Scrolling

document.querySelectorAll('.nav-links a, .btn, .btn-outline').forEach(link => {

    link.addEventListener('click', function(event) {

        const targetId = this.getAttribute('href');

        if (targetId && targetId.startsWith('#')) {

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }

    });

});


// 2. Contact Form Submission

const contactForm = document.getElementById('contactForm');

if (contactForm) {

    contactForm.addEventListener('submit', async function(event) {

        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            alert('Please fill in all fields!');
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    message: message
                })
            });

            const data = await response.json();

            if (response.ok) {
                alert('Thank you, ' + name + '! Your message has been received.');
                contactForm.reset();
            } else {
                alert(data.message || 'Submission failed!');
            }

        } catch (error) {
            console.error('Error:', error);
            alert('Backend connection failed. Please try again.');
        }

    });

}


// 3. Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    '.about-card, .detail-box, .skill-card, .project-card, .education-card, .internship-card'
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {

    element.classList.add('reveal');

    observer.observe(element);

});


// 4. Current Year in Footer

const footerText = document.querySelector('footer p:last-child');

if (footerText) {

    footerText.textContent =
        '© ' + new Date().getFullYear() +
        ' My Personal Portfolio. All Rights Reserved.';

}


// 5. Welcome Message in Console

console.log('Welcome to My Personal Portfolio!');

console.log('Website loaded successfully.');

console.log('NEW CONTACT SCRIPT LOADED');

// 6. Load Skills from MySQL API

async function loadSkills() {

    try {

        const response = await fetch(`${API_BASE_URL}/api/skills`);

        const data = await response.json();

        if (data.success) {

            const skillsContainer = document.getElementById('skillsContainer');

            skillsContainer.innerHTML = '';

            data.skills.forEach((skill, index) => {

                const skillCard = document.createElement('div');

                skillCard.className = 'skill-card';

                skillCard.innerHTML = `
                    <span>${String(index + 1).padStart(2, '0')}</span>
                    <h3>${skill.skill_name}</h3>
                    <p>${skill.skill_description || ''}</p>
                `;

                skillsContainer.appendChild(skillCard);

            });

            console.log('Skills Displayed Successfully!');

        }

    } catch (error) {

        console.error('Skills API Error:', error);

    }

}

loadSkills();

// 7. Load Projects from MySQL API

async function loadProjects() {

    try {

        const response = await fetch(`${API_BASE_URL}/api/projects`);

        const data = await response.json();

        if (data.success) {

            const projectsContainer = document.getElementById('projectsContainer');

            projectsContainer.innerHTML = '';

            data.projects.forEach((project, index) => {

                const projectCard = document.createElement('div');

                projectCard.className = 'project-card';

                const icons = ['☕', '🔧', '💻', '🚀'];

                projectCard.innerHTML = `
                    <div class="project-icon">${icons[index % icons.length]}</div>
                    <h3>${project.project_name}</h3>
                    <p>${project.project_description || ''}</p>
                    <a href="${project.project_link}" target="_blank" rel="noopener noreferrer">
                        View Project →
                    </a>
                `;

                projectsContainer.appendChild(projectCard);

            });

            console.log('Projects Displayed Successfully!');

        }

    } catch (error) {

        console.error('Projects API Error:', error);

    }

}

loadProjects();