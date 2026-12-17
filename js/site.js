/* Kali-Soft: everything the page needs, no libraries. */
(function () {
    'use strict';

    var root = document.documentElement;
    var header = document.getElementById('site-header');
    var toggle = header.querySelector('.nav-toggle');
    var nav = document.getElementById('site-nav');

    /* ---------- Mobile menu ---------- */

    function setMenu(open) {
        header.classList.toggle('nav-open', open);
        toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', function () {
        setMenu(!header.classList.contains('nav-open'));
    });

    nav.addEventListener('click', function (event) {
        if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && header.classList.contains('nav-open')) {
            setMenu(false);
            toggle.focus();
        }
    });

    /* ---------- Highlight the section in view ---------- */

    var links = Array.prototype.slice.call(nav.querySelectorAll('.nav-link'));

    if ('IntersectionObserver' in window) {
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                links.forEach(function (link) {
                    var current = link.getAttribute('href') === '#' + entry.target.id;
                    link.classList.toggle('is-current', current);
                    if (current) link.setAttribute('aria-current', 'true');
                    else link.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });

        links.forEach(function (link) {
            var section = document.querySelector(link.getAttribute('href'));
            if (section) spy.observe(section);
        });

        /* Clear the highlight back at the top of the page */
        var top = document.querySelector('.hero-grid');
        new IntersectionObserver(function (entries) {
            if (entries[0].isIntersecting) {
                links.forEach(function (link) {
                    link.classList.remove('is-current');
                    link.removeAttribute('aria-current');
                });
            }
        }, { rootMargin: '-45% 0px -50% 0px' }).observe(top);
    }

    /* ---------- Fade sections in as they scroll into view ---------- */

    var reveals = document.querySelectorAll('.reveal');
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if ('IntersectionObserver' in window && !reduceMotion) {
        root.classList.add('reveal-ready');
        var revealer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealer.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -10% 0px' });
        Array.prototype.forEach.call(reveals, function (el) { revealer.observe(el); });
    }

    /* ---------- Contact form ----------
       GitHub Pages is static, so the message goes to the visitor's email app,
       pre-filled. Swap this for a form service later if wanted. */

    var form = document.getElementById('contact-form');
    var status = document.getElementById('form-status');
    var to = 'support@kali-soft.com';

    function field(id) { return document.getElementById(id); }

    // "required" accepts whitespace-only input, so trimmed values are checked too.
    ['name', 'message'].forEach(function (id) {
        field(id).addEventListener('input', function () { this.setCustomValidity(''); });
    });

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        var name = field('name').value.trim();
        var email = field('email').value.trim();
        var message = field('message').value.trim();

        if (name.length < 2) {
            field('name').setCustomValidity('Please enter your name.');
        } else if (!message) {
            field('message').setCustomValidity('Please write a message.');
        }
        if (!form.reportValidity()) return;

        var subject = 'Website message from ' + name;
        var body = message + '\n\n---\nFrom: ' + name + '\nEmail: ' + email;

        window.location.href = 'mailto:' + to +
            '?subject=' + encodeURIComponent(subject) +
            '&body=' + encodeURIComponent(body);

        status.innerHTML = 'Your email app should open with your message ready to send. ' +
            'If it doesn\u2019t, email us at <a href="mailto:' + to + '">' + to + '</a>.';
    });

    /* ---------- Footer year ---------- */

    field('year').textContent = new Date().getFullYear();
})();
