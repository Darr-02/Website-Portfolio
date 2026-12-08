// ── Typewriter ──
window.addEventListener("load", () => {
    const hash = window.location.hash;
    if (!hash || hash === "#home") return;

    if (window.__skipHomeReset) return;

    setTimeout(() => {
        window.location.hash = "#home";
    }, 50);
});

const text = "IoT Student!";
const x = document.getElementById("typewriter");
const speed = 150;
const wait = 1000;

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function typeWriter() {
    while (true) {
        for (let i = 0; i < text.length; i++) {
            x.innerText = text.substring(0, i + 1);
            await sleep(speed);
        }
        await sleep(wait);
        for (let i = text.length; i > 0; i--) {
            x.innerText = text.substring(0, i - 1);
            await sleep(speed);
        }
        await sleep(wait);
    }
}

// ── Skill tabs ──
function showContent(tabName) {
    document.querySelectorAll('.tab').forEach(function(tab) {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.section').forEach(content => content.classList.remove('active'));
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

window.onload = function() {
    typeWriter();
};

// ── Navbar hamburger ──
const navMenu = document.querySelector('nav ul');
const menuBtn = document.getElementById("menu");

menuBtn.addEventListener('click', function(event) {
    event.stopPropagation();
    menuBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.classList.toggle('menu-open');
});

document.addEventListener("click", function(event) {
    if (!navMenu.contains(event.target) && event.target !== menuBtn) {
        navMenu.classList.remove("active");
        menuBtn.classList.remove("active");
        document.body.classList.remove("menu-open");
    }
});

// Close menu when a nav link is clicked
navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        // When user clicks an anchor, do not force back to #home on load.
        window.__skipHomeReset = true;

        navMenu.classList.remove("active");
        menuBtn.classList.remove("active");
        document.body.classList.remove("menu-open");

        // Allow next real refresh to apply the reset again.
        setTimeout(() => {
            window.__skipHomeReset = false;
        }, 300);
    });
});

// ── Active navbar highlight on scroll ──
let sections = document.querySelectorAll('section, main');
let navLinks = document.querySelectorAll('nav ul li a');

window.addEventListener('scroll', () => {
    let scrollMiddle = window.scrollY + window.innerHeight / 2;
    let currentId = "";

    [...sections].reverse().forEach(sec => {
        let offset = sec.offsetTop;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (scrollMiddle >= offset && scrollMiddle < offset + height) {
            currentId = id;
        }
    });

    if (currentId === "") {
        currentId = "home";
    }

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('active');
        }
    });
});

// ── Swiper ──
const swiper = new Swiper('.swiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    centeredSlides: true,
loop: false,
    grabCursor: true,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    keyboard: {
        enabled: true,
    },
    breakpoints: {
        1024: {
            cssMode: true,
            grabCursor: false,
        }
    }
});

// ── ID Card 3D tilt ──
const card = document.querySelector('.id-card');
const container = document.querySelector('.image');

if (card && container) {
    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = (y - rect.height / 2) / 18;
        const rotateY = (rect.width / 2 - x) / 18;
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    container.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0deg) rotateY(0deg)';
        card.style.transition = 'transform 0.5s ease';
    });

    container.addEventListener('mouseenter', () => {
        card.style.transition = 'transform 0.1s ease';
    });
}

document.querySelector(".credit span").textContent = new Date().getFullYear();

// ── Certificate Zoom Modal ──
const certModal = document.getElementById("cert-modal");
const certModalImg = document.getElementById("cert-modal-img");
const certModalTitle = document.getElementById("cert-modal-title");
const certModalStage = document.getElementById("cert-modal-stage");
const certZoomInBtn = document.getElementById("cert-zoom-in");
const certZoomOutBtn = document.getElementById("cert-zoom-out");
const certZoomResetBtn = document.getElementById("cert-zoom-reset");
const certModalCloseBtn = document.getElementById("cert-modal-close");
const certZoomLevelEl = document.getElementById("cert-zoom-level");

if (certModal && certModalImg && certModalStage) {
    const MIN_ZOOM = 0.5;
    const MAX_ZOOM = 4;
    const ZOOM_STEP = 0.25;

    let zoomScale = 1;
    let panX = 0;
    let panY = 0;
    let isDragging = false;
    let didDrag = false;
    let dragStartX = 0;
    let dragStartY = 0;

    function applyCertTransform() {
        if (zoomScale <= 1) {
            panX = 0;
            panY = 0;
        }
        certModalImg.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomScale})`;
        certZoomLevelEl.textContent = `${Math.round(zoomScale * 100)}%`;
        certZoomInBtn.disabled = zoomScale >= MAX_ZOOM;
        certZoomOutBtn.disabled = zoomScale <= MIN_ZOOM;
        certModalImg.classList.toggle("is-zoomed", zoomScale > 1);
    }

    function setCertZoom(nextScale) {
        zoomScale = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(nextScale.toFixed(2))));
        applyCertTransform();
    }

    function openCertModal(src, title) {
        certModalImg.src = src;
        certModalImg.alt = title || "Certificate preview";
        certModalTitle.textContent = title || "Certificate";
        zoomScale = 1;
        panX = 0;
        panY = 0;
        applyCertTransform();

        certModal.classList.add("active");
        certModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
    }

    function closeCertModal() {
        certModal.classList.remove("active");
        certModal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
        isDragging = false;
        certModalImg.classList.remove("is-dragging");
    }

    document.querySelectorAll("#certi .cert-zoom-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const card = btn.closest(".content");
            const img = card?.querySelector("img.cert");
            const heading = card?.querySelector("h3");
            if (!img) return;
            openCertModal(img.getAttribute("src"), heading?.textContent?.trim() || img.alt);
        });
    });

    certZoomInBtn.addEventListener("click", () => setCertZoom(zoomScale + ZOOM_STEP));
    certZoomOutBtn.addEventListener("click", () => setCertZoom(zoomScale - ZOOM_STEP));
    certZoomResetBtn.addEventListener("click", () => {
        panX = 0;
        panY = 0;
        setCertZoom(1);
    });
    certModalCloseBtn.addEventListener("click", closeCertModal);

    certModalStage.addEventListener("click", (e) => {
        if (didDrag) {
            didDrag = false;
            return;
        }
        if (e.target === certModalStage) {
            closeCertModal();
        }
    });

    certModalStage.addEventListener("wheel", (e) => {
        if (!certModal.classList.contains("active")) return;
        e.preventDefault();
        const delta = e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP;
        setCertZoom(zoomScale + delta);
    }, { passive: false });

    certModalImg.addEventListener("click", (e) => {
        if (didDrag) return;
        if (zoomScale <= 1) {
            e.stopPropagation();
            setCertZoom(2);
        }
    });

    certModalImg.addEventListener("dblclick", (e) => {
        e.preventDefault();
        if (zoomScale > 1) {
            panX = 0;
            panY = 0;
            setCertZoom(1);
        }
    });

    certModalImg.addEventListener("pointerdown", (e) => {
        if (zoomScale <= 1) return;
        isDragging = true;
        didDrag = false;
        dragStartX = e.clientX - panX;
        dragStartY = e.clientY - panY;
        certModalImg.classList.add("is-dragging");
        certModalImg.setPointerCapture(e.pointerId);
    });

    certModalImg.addEventListener("pointermove", (e) => {
        if (!isDragging) return;
        didDrag = true;
        panX = e.clientX - dragStartX;
        panY = e.clientY - dragStartY;
        certModalImg.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomScale})`;
    });

    function endDrag(e) {
        if (!isDragging) return;
        isDragging = false;
        certModalImg.classList.remove("is-dragging");
        if (e.pointerId !== undefined && certModalImg.hasPointerCapture(e.pointerId)) {
            certModalImg.releasePointerCapture(e.pointerId);
        }
        setTimeout(() => {
            didDrag = false;
        }, 0);
    }

    certModalImg.addEventListener("pointerup", endDrag);
    certModalImg.addEventListener("pointercancel", endDrag);

    document.addEventListener("keydown", (e) => {
        if (!certModal.classList.contains("active")) return;
        if (e.key === "Escape") closeCertModal();
        else if (e.key === "+" || e.key === "=") setCertZoom(zoomScale + ZOOM_STEP);
        else if (e.key === "-") setCertZoom(zoomScale - ZOOM_STEP);
        else if (e.key === "0") {
            panX = 0;
            panY = 0;
            setCertZoom(1);
        }
    });
}