// ===================================
// NAVIGATION MODE - Simpler Fixed Version
// ===================================

// State
let scale = 1;
let translateX = 0;
let translateY = 0;
let isDragging = false;
let startX = 0;
let startY = 0;
let routesVisible = true;

// Zoom limits
const MIN_SCALE = 0.5;
const MAX_SCALE = 3;
const ZOOM_STEP = 0.2;

// Elements
const mapWrapper = document.getElementById('mapWrapper');
const mapContainer = document.getElementById('mapContainer');
const campusMapImage = document.getElementById('campusMapImage');
const routesCanvas = document.getElementById('routesCanvas');
const ctx = routesCanvas.getContext('2d');
const zoomInBtn = document.getElementById('zoomIn');
const zoomOutBtn = document.getElementById('zoomOut');
const resetViewBtn = document.getElementById('resetView');
const toggleRoutesBtn = document.getElementById('toggleRoutes');

// Route definitions (coordinates in natural image pixels - 1856x1088)
// Based on the actual tilemap data and visual inspection of world.png
const routes = [
    {
        name: "Main Gate → Felicity Ground",
        color: "#ff00ff",
        glowColor: "rgba(255, 0, 255, 0.6)",
        points: [
            { x: 100, y: 1000 },     // Main gate area (bottom left)
            { x: 300, y: 900 },
            { x: 500, y: 820 },
            { x: 700, y: 760 },
            { x: 900, y: 720 },
            { x: 1050, y: 700 },
            { x: 1237, y: 694 },     // Felicity ground
        ]
    },
    {
        name: "Main Gate → Himalaya",
        color: "#00ffff",
        glowColor: "rgba(0, 255, 255, 0.6)",
        points: [
            { x: 100, y: 1000 },     // Main gate
            { x: 200, y: 920 },
            { x: 280, y: 840 },
            { x: 320, y: 760 },
            { x: 360, y: 700 },
            { x: 401, y: 669 },      // Himalaya
        ]
    },
    {
        name: "Felicity Ground → Himalaya",
        color: "#ffff00",
        glowColor: "rgba(255, 255, 0, 0.6)",
        points: [
            { x: 1237, y: 694 },     // Felicity ground
            { x: 1100, y: 693 },
            { x: 950, y: 691 },
            { x: 800, y: 688 },
            { x: 650, y: 683 },
            { x: 500, y: 677 },
            { x: 401, y: 669 },      // Himalaya
        ]
    }
];

// Animation state
let dashOffset = 0;

// ===================================
// Canvas Setup
// ===================================
function setupCanvas() {
    const img = campusMapImage;

    // Canvas pixel dimensions = natural image size
    routesCanvas.width = img.naturalWidth;
    routesCanvas.height = img.naturalHeight;

    // Canvas display size matches image display size (via CSS)
    const rect = img.getBoundingClientRect();
    routesCanvas.style.width = rect.width + 'px';
    routesCanvas.style.height = rect.height + 'px';

    console.log('Canvas setup:');
    console.log(` - Pixel size: ${routesCanvas.width}x${routesCanvas.height}`);
    console.log(` - Display size: ${rect.width}x${rect.height}`);
}

// ===================================
// Drawing Functions
// ===================================
function drawArrow(x1, y1, x2, y2, color) {
    const headLength = 20;
    const angle = Math.atan2(y2 - y1, x2 - x1);

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(
        x2 - headLength * Math.cos(angle - Math.PI / 6),
        y2 - headLength * Math.sin(angle - Math.PI / 6)
    );
    ctx.lineTo(
        x2 - headLength * Math.cos(angle + Math.PI / 6),
        y2 - headLength * Math.sin(angle + Math.PI / 6)
    );
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
}

function drawRoute(route) {
    if (!route.points || route.points.length < 2) return;

    const points = route.points;

    // Glow effect
    ctx.shadowBlur = 20;
    ctx.shadowColor = route.glowColor;

    // Path styling
    ctx.strokeStyle = route.color;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Animated dashed line
    ctx.setLineDash([25, 12]);
    ctx.lineDashOffset = -dashOffset;

    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);

    for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
    }

    ctx.stroke();
    ctx.setLineDash([]);

    // Draw arrows at intervals
    for (let i = 0; i < points.length - 1; i += 2) {
        const p1 = points[i];
        const p2 = points[Math.min(i + 1, points.length - 1)];
        drawArrow(p1.x, p1.y, p2.x, p2.y, route.color);
    }

    // Final arrow
    const lastIdx = points.length - 1;
    if (lastIdx > 0) {
        drawArrow(points[lastIdx - 1].x, points[lastIdx - 1].y,
            points[lastIdx].x, points[lastIdx].y, route.color);
    }

    // Route label  
    ctx.shadowBlur = 15;
    ctx.font = 'bold 24px Rajdhani, sans-serif';
    ctx.fillStyle = route.color;
    ctx.textAlign = 'center';

    const midIdx = Math.floor(points.length / 2);
    const labelX = points[midIdx].x;
    const labelY = points[midIdx].y - 30;

    ctx.fillText(route.name, labelX, labelY);
    ctx.shadowBlur = 0;
}

function drawRoutes() {
    if (!routesVisible) return;

    ctx.clearRect(0, 0, routesCanvas.width, routesCanvas.height);
    routes.forEach(route => drawRoute(route));
}

function animate() {
    dashOffset += 1;
    if (dashOffset > 37) dashOffset = 0;

    drawRoutes();
    requestAnimationFrame(animate);
}

// ===================================
// Zoom & Pan
// ===================================
function updateTransform() {
    mapWrapper.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
}

function zoomIn() {
    scale = Math.min(scale + ZOOM_STEP, MAX_SCALE);
    updateTransform();
}

function zoomOut() {
    scale = Math.max(scale - ZOOM_STEP, MIN_SCALE);
    updateTransform();
}

function resetView() {
    scale = 1;
    translateX = 0;
    translateY = 0;
    updateTransform();
}

// Mouse wheel zoom
mapContainer.addEventListener('wheel', (e) => {
    e.preventDefault();

    const delta = e.deltaY > 0 ? -ZOOM_STEP : ZOOM_STEP;
    const newScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, scale + delta));

    if (newScale !== scale) {
        const rect = mapContainer.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const scaleRatio = newScale / scale;
        translateX = mouseX - (mouseX - translateX) * scaleRatio;
        translateY = mouseY - (mouseY - translateY) * scaleRatio;

        scale = newScale;
        updateTransform();
    }
}, { passive: false });

// Pan/drag
function startDrag(x, y) {
    isDragging = true;
    startX = x - translateX;
    startY = y - translateY;
    mapContainer.style.cursor = 'grabbing';
}

function drag(x, y) {
    if (!isDragging) return;
    translateX = x - startX;
    translateY = y - startY;
    updateTransform();
}

function endDrag() {
    isDragging = false;
    mapContainer.style.cursor = 'grab';
}

mapContainer.addEventListener('mousedown', (e) => {
    if (e.button === 0) {
        startDrag(e.clientX, e.clientY);
        e.preventDefault();
    }
});

document.addEventListener('mousemove', (e) => drag(e.clientX, e.clientY));
document.addEventListener('mouseup', endDrag);

// Touch events
let touchStartDistance = 0;
let touchStartScale = 1;

mapContainer.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
        startDrag(e.touches[0].clientX, e.touches[0].clientY);
    } else if (e.touches.length === 2) {
        endDrag();
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        touchStartDistance = Math.sqrt(dx * dx + dy * dy);
        touchStartScale = scale;
    }
    e.preventDefault();
}, { passive: false });

mapContainer.addEventListener('touchmove', (e) => {
    if (e.touches.length === 1 && isDragging) {
        drag(e.touches[0].clientX, e.touches[0].clientY);
    } else if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE,
            touchStartScale * (distance / touchStartDistance)));
        updateTransform();
    }
    e.preventDefault();
}, { passive: false });

mapContainer.addEventListener('touchend', (e) => {
    if (e.touches.length === 0) endDrag();
    else if (e.touches.length === 1) touchStartDistance = 0;
});

// ===================================
// Controls
// ===================================
zoomInBtn.addEventListener('click', zoomIn);
zoomOutBtn.addEventListener('click', zoomOut);
resetViewBtn.addEventListener('click', resetView);

toggleRoutesBtn.addEventListener('click', () => {
    routesVisible = !routesVisible;
    routesCanvas.classList.toggle('hidden', !routesVisible);
    toggleRoutesBtn.classList.toggle('active', routesVisible);
});

// Keyboard
document.addEventListener('keydown', (e) => {
    switch (e.key.toLowerCase()) {
        case '+':
        case '=':
            zoomIn();
            break;
        case '-':
        case '_':
            zoomOut();
            break;
        case 'r':
            resetView();
            break;
        case 't':
            toggleRoutesBtn.click();
            break;
        case 'escape':
            goBack();
            break;
        case 'arrowup':
            translateY += 50;
            updateTransform();
            break;
        case 'arrowdown':
            translateY -= 50;
            updateTransform();
            break;
        case 'arrowleft':
            translateX += 50;
            updateTransform();
            break;
        case 'arrowright':
            translateX -= 50;
            updateTransform();
            break;
    }
});

// ===================================
// Instructions
// ===================================
function closeInstructions() {
    document.getElementById('instructionsPanel').classList.add('hidden');
}

setTimeout(() => {
    const panel = document.getElementById('instructionsPanel');
    if (panel && !panel.classList.contains('hidden')) {
        panel.style.opacity = '0';
        setTimeout(() => panel.classList.add('hidden'), 500);
    }
}, 10000);

// ===================================
// Navigation
// ===================================
function goBack() {
    document.body.style.opacity = '0';
    setTimeout(() => window.location.href = 'landing.html', 500);
}

// ===================================
// Initialize
// ===================================
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

campusMapImage.addEventListener('load', () => {
    setupCanvas();
    animate();
});

if (campusMapImage.complete) {
    setupCanvas();
    animate();
}

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    resetView();
    toggleRoutesBtn.classList.add('active');
});

console.log('🗺️ Navigation Mode initialized!');
