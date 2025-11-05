
        // Navbar scroll effect
        const nav = document.querySelector('.navbar');
        window.addEventListener('scroll', () => {
            nav.classList.toggle('scrolled', window.scrollY > 24);
            const toTop = document.getElementById('toTop');
            toTop.style.display = window.scrollY > 500 ? 'flex' : 'none';
        });

        // Smooth scroll for nav links (native behavior plus offset for fixed nav)
        document.querySelectorAll('.nav-link[href^="#"]').forEach(link => {
            link.addEventListener('click', e => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (!target) return;
                const offset = 72; // nav height
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            });
        });

        // Reveal on scroll using IntersectionObserver
        const io = new IntersectionObserver((entries) => {
            for (const e of entries) {
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    io.unobserve(e.target);
                }
            }
        }, { threshold: 0.12 });

        document.querySelectorAll('.reveal').forEach(el => io.observe(el));

        // Counters animation
        function animateCounter(el, end) {
            const start = 0;
            const duration = 1400;
            let startTime = null;
            function step(timestamp) {
                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / duration, 1);
                const eased = progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress; // eased
                el.textContent = Math.floor(start + (end - start) * eased).toLocaleString();
                if (progress < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
        }

        const counters = document.querySelectorAll('.counter');
        const cObs = new IntersectionObserver((entries) => {
            for (const e of entries) {
                if (e.isIntersecting) {
                    const el = e.target;
                    const end = parseInt(el.dataset.count, 10) || 0;
                    animateCounter(el, end);
                    cObs.unobserve(el);
                }
            }
        }, { threshold: 0.6 });

        counters.forEach(c => cObs.observe(c));

        // Back to top behavior
        document.getElementById('toTop').addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Contact form simple handler (demo)
        document.getElementById('contactForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const msg = document.getElementById('message').value.trim();
            if (!name || !email || !msg) {
                alert('Please complete the form.');
                return;
            }
            // In production, send to server / use fetch to your endpoint.
            alert('Thanks, ' + name + '! Your message was received — we will contact you soon.');
            e.target.reset();
        });

        // Small accessibility improvement: focus outlines for keyboard users
        window.addEventListener('keydown', function (e) {
            if (e.key === 'Tab') document.body.classList.add('user-is-tabbing');
        }, { once: true });

