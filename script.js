/**
 * CV PORTFOLIO INTERACTIVE SCRIPT
 * Compiled for ARDAN TRI MAHARDIANSYAH
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (window.lucide) {
        lucide.createIcons();
    }

    // 2. Initialize Canvas Particle Grid
    initCanvasGrid();

    // 3. Initialize Real-Time Digital HUD Clock
    initHUDClock();
});

// Grid background setup
function initCanvasGrid() {
    const canvas = document.getElementById('cyber-grid-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    const gridSize = 45;
    const dots = [];

    // Setup coordinates
    function setupGrid() {
        dots.length = 0;
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;

        for (let x = 0; x < width; x += gridSize) {
            for (let y = 0; y < height; y += gridSize) {
                dots.push({
                    x: x,
                    y: y,
                    ox: x,
                    oy: y
                });
            }
        }
    }

    setupGrid();
    window.addEventListener('resize', setupGrid);

    // Track mouse
    const mouse = { x: -1000, y: -1000, r: 140 };
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = -1000;
        mouse.y = -1000;
    });

    // Particle nodes
    const floaters = [];
    for (let i = 0; i < 30; i++) {
        floaters.push({
            x: Math.random() * width,
            y: Math.random() * height,
            s: 0.1 + Math.random() * 0.4,
            size: 1 + Math.random() * 2
        });
    }

    function animate() {
        ctx.fillStyle = 'rgba(7, 7, 10, 0.2)';
        ctx.fillRect(0, 0, width, height);

        // Draw grid lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.015)';
        ctx.beginPath();
        for (let x = 0; x < width; x += gridSize) {
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
        }
        for (let y = 0; y < height; y += gridSize) {
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
        }
        ctx.stroke();

        // Draw dots with magnetic mouse force
        dots.forEach(dot => {
            const dx = mouse.x - dot.ox;
            const dy = mouse.y - dot.oy;
            const dist = Math.sqrt(dx * dx + dy * dy);

            let tx = dot.ox;
            let ty = dot.oy;

            if (dist < mouse.r) {
                const force = (mouse.r - dist) / mouse.r;
                const angle = Math.atan2(dy, dx);
                tx = dot.ox - Math.cos(angle) * force * 15;
                ty = dot.oy - Math.sin(angle) * force * 15;
            }

            dot.x += (tx - dot.x) * 0.1;
            dot.y += (ty - dot.y) * 0.1;

            if (dist < mouse.r) {
                const alpha = (1 - dist / mouse.r) * 0.5;
                ctx.fillStyle = 'rgba(251,191,36, ' + alpha + ')';
                ctx.beginPath();
                ctx.arc(dot.x, dot.y, 2, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillStyle = 'rgba(255,255,255,0.04)';
                ctx.fillRect(dot.x - 0.5, dot.y - 0.5, 1, 1);
            }
        });

        // Draw floaters
        ctx.fillStyle = 'rgba(251,191,36, 0.2)';
        floaters.forEach(f => {
            f.y -= f.s;
            if (f.y < 0) {
                f.y = height;
                f.x = Math.random() * width;
            }
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(animate);
    }
    animate();
}

// HUD live digital clock
function initHUDClock() {
    const clockEl = document.getElementById('digital-clock');
    if (!clockEl) return;

    function tick() {
        const d = new Date();
        const timestr = d.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' }) + ' | ' +
                        String(d.getHours()).padStart(2, '0') + ':' +
                        String(d.getMinutes()).padStart(2, '0') + ':' +
                        String(d.getSeconds()).padStart(2, '0');
        clockEl.textContent = timestr.toUpperCase();
    }
    tick();
    setInterval(tick, 1000);
}

// Tab switcher mechanism
function switchTab(tabId) {
    // 1. Hide all panels
    const panels = document.querySelectorAll('.tab-panel');
    panels.forEach(p => p.classList.add('hidden'));

    // 2. Remove active formatting for buttons
    const buttons = document.querySelectorAll('.tab-button');
    buttons.forEach(btn => {
        btn.classList.remove('active', 'border-t', 'border-x', 'border-cyber-accent', 'bg-[#0d0d15]', 'text-white', 'font-bold');
        btn.classList.add('text-slate-400');
    });

    // 3. Show target panel
    const targetPanel = document.getElementById('panel-' + tabId);
    if (targetPanel) {
        targetPanel.classList.remove('hidden');
    }

    // 4. Style sender button
    const targetBtn = document.getElementById('btn-' + tabId);
    if (targetBtn) {
        targetBtn.classList.add('active', 'border-t', 'border-x', 'border-cyber-accent', 'bg-[#0d0d15]', 'text-white', 'font-bold');
        targetBtn.classList.remove('text-slate-400');
    }

    // 5. Re-trigger lucide render for safe layout sync
    if (window.lucide) {
        lucide.createIcons();
    }
}