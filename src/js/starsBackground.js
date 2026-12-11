export function initStarsBackground(selector = '#stars') {
    const canvas = document.querySelector(selector);
    const bgCtx = canvas.getContext('2d');

    if (!canvas) return;

    function resize() {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    // Create star objects with random positions and small drift velocities.
    const starCount = 150;
    const stars = [];
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 2 + 0.5,
            vx: (Math.random() - 0.5) * 0.05,
            vy: (Math.random() - 0.5) * 0.05,
            opacity: Math.random() * 0.7 + 0.3,
            direction: Math.random() > 0.5 ? 1 : -1,
            twinkleSpeed: Math.random() * 0.01 + 0.002
        });
    }

    function draw() {
        bgCtx.clearRect(0, 0, canvas.width, canvas.height);
        // Draw stars
        bgCtx.shadowBlur = 10;
        bgCtx.shadowColor = '#ffffff';
        
        bgCtx.fillStyle = 'white';

        for (const s of stars) {
            s.x += s.vx;
            s.y += s.vy;

            s.opacity += s.direction * s.twinkleSpeed;

            if (s.opacity > 1 || s.opacity < 0.3) {
                s.direction *= -1;
            }
            // wrap around edges to create continuous motion
            if (s.x < 0) s.x += canvas.width;
            if (s.x > canvas.width) s.x -= canvas.width;
            if (s.y < 0) s.y += canvas.height;
            if (s.y > canvas.height) s.y -= canvas.height;
            bgCtx.beginPath();
            bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            bgCtx.fill();

            const radius = s.r;
            const alpha = s.opacity;

            //alpha = Math.min(alpha, 1);

            bgCtx.fillStyle = `rgba(255,255,255,${alpha})`;

            bgCtx.beginPath();
            bgCtx.arc(s.x, s.y, radius, 0, Math.PI * 2);
            bgCtx.fill();
        }

        bgCtx.shadowBlur = 0;
            
        //requestAnimationFrame(draw);
    }

    draw();
};