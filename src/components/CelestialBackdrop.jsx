import { useEffect, useRef } from "react";

const STAR_COUNT = 112;
const DUST_LIMIT = 72;
const SECTION_IDS = ["about", "services", "packages", "portfolio", "contact"];

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function CelestialBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointerQuery = window.matchMedia("(pointer: fine)");
    const stars = [];
    const dust = [];
    const meteors = [];
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let scrollY = window.scrollY;
    let previousScrollY = window.scrollY;
    let lastFrame = 0;
    let frameId = 0;
    let lastPointer = null;
    let pointer = { x: 0, y: 0, active: false };
    let reducedMotion = motionQuery.matches;
    let visible = document.visibilityState === "visible";
    const observedSections = new Set();

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      stars.length = 0;
      const starCount = width < 600 ? 68 : STAR_COUNT;
      for (let index = 0; index < starCount; index += 1) {
        stars.push({
          x: Math.random(),
          y: Math.random(),
          radius: randomBetween(0.45, 1.45),
          depth: randomBetween(0.2, 1),
          phase: randomBetween(0, Math.PI * 2),
          speed: randomBetween(0.35, 1.2),
        });
      }
    }

    function draw(now) {
      frameId = 0;
      context.clearRect(0, 0, width, height);

      const rootStyle = getComputedStyle(document.documentElement);
      const starColor = rootStyle.getPropertyValue("--star-rgb").trim() || "220, 231, 255";
      const meteorColor = rootStyle.getPropertyValue("--meteor-color").trim() || "#f2c66d";

      stars.forEach((star) => {
        const drift = reducedMotion ? 0 : scrollY * star.depth * 0.012;
        let x = star.x * width;
        let y = (star.y * height + drift) % height;

        if (!reducedMotion && pointer.active) {
          const dx = (x - pointer.x) / width;
          const dy = (y - pointer.y) / height;
          const distance = Math.hypot(dx, dy);
          if (distance < 0.14) {
            const influence = (1 - distance / 0.14) * star.depth * 12;
            x += dx * influence * 18;
            y += dy * influence * 18;
          }
        }

        const twinkle = reducedMotion
          ? 0.64
          : 0.43 + ((Math.sin(now * 0.001 * star.speed + star.phase) + 1) / 2) * 0.48;
        context.beginPath();
        context.fillStyle = `rgba(${starColor}, ${twinkle})`;
        context.arc(x, y, star.radius, 0, Math.PI * 2);
        context.fill();
      });

      for (let index = meteors.length - 1; index >= 0; index -= 1) {
        const meteor = meteors[index];
        const progress = reducedMotion ? 0.48 : (now - meteor.startedAt) / meteor.duration;
        if (progress >= 1) {
          meteors.splice(index, 1);
          continue;
        }

        const x = meteor.x + meteor.dx * progress;
        const y = meteor.y + meteor.dy * progress;
        const trailLength = 118 * (reducedMotion ? 0.55 : Math.sin(Math.PI * progress) * 0.45 + 0.55);
        const tailX = x - meteor.dx * (trailLength / Math.abs(meteor.dx));
        const tailY = y - meteor.dy * (trailLength / Math.abs(meteor.dx));
        const gradient = context.createLinearGradient(tailX, tailY, x, y);
        gradient.addColorStop(0, "rgba(255,255,255,0)");
        gradient.addColorStop(0.72, meteorColor);
        gradient.addColorStop(1, "rgba(255,255,255,.95)");
        context.beginPath();
        context.strokeStyle = gradient;
        context.lineWidth = 1.4;
        context.moveTo(tailX, tailY);
        context.lineTo(x, y);
        context.stroke();
        context.beginPath();
        context.fillStyle = meteorColor;
        context.arc(x, y, 1.7, 0, Math.PI * 2);
        context.fill();
      }

      if (!reducedMotion) {
        for (let index = dust.length - 1; index >= 0; index -= 1) {
          const particle = dust[index];
          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.life -= 1;
          if (particle.life <= 0) {
            dust.splice(index, 1);
            continue;
          }

          context.beginPath();
          context.fillStyle = `rgba(${starColor}, ${particle.life / particle.maxLife * 0.7})`;
          context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
          context.fill();
        }
      }

      if (!reducedMotion && visible) frameId = window.requestAnimationFrame(draw);
    }

    function requestDraw() {
      if (!frameId && visible) frameId = window.requestAnimationFrame(draw);
    }

    function handleResize() {
      resizeCanvas();
      if (reducedMotion) draw(performance.now());
      else requestDraw();
    }

    function handlePointerMove(event) {
      if (!finePointerQuery.matches || reducedMotion) return;
      const current = { x: event.clientX, y: event.clientY };
      pointer = { ...current, active: true };

      if (lastPointer && Math.hypot(current.x - lastPointer.x, current.y - lastPointer.y) > 14) {
        dust.push({
          x: current.x,
          y: current.y,
          vx: randomBetween(-0.25, 0.25),
          vy: randomBetween(-0.45, 0.05),
          radius: randomBetween(0.55, 1.2),
          life: 34,
          maxLife: 34,
        });
        if (dust.length > DUST_LIMIT) dust.shift();
      }

      lastPointer = current;
      requestDraw();
    }

    function clearPointer() {
      pointer.active = false;
      lastPointer = null;
    }

    function handleScroll() {
      previousScrollY = scrollY;
      scrollY = window.scrollY;
      requestDraw();
    }

    function handleVisibilityChange() {
      visible = document.visibilityState === "visible";
      if (visible) requestDraw();
      else if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    }

    function handleMotionChange(event) {
      reducedMotion = event.matches;
      if (reducedMotion) {
        dust.length = 0;
        meteors.length = 0;
        pointer.active = false;
        if (frameId) window.cancelAnimationFrame(frameId);
        frameId = 0;
        draw(performance.now());
      } else requestDraw();
    }

    resizeCanvas();
    draw(performance.now());
    const sectionObserver = new IntersectionObserver((entries) => {
      const nextSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
      if (!nextSection || observedSections.has(nextSection.target.id)) return;

      observedSections.add(nextSection.target.id);
      if (!reducedMotion && previousScrollY <= scrollY) {
        const startX = randomBetween(width * 0.64, width * 0.94);
        const startY = randomBetween(height * 0.12, height * 0.56);
        meteors.push({
          x: startX,
          y: startY,
          dx: -randomBetween(width * 0.14, width * 0.24),
          dy: randomBetween(height * 0.06, height * 0.12),
          startedAt: performance.now(),
          duration: 820,
        });
        requestDraw();
      }
    }, { rootMargin: "-28% 0px -52% 0px", threshold: 0.12 });

    SECTION_IDS.forEach((sectionId) => {
      const section = document.getElementById(sectionId);
      if (section) sectionObserver.observe(section);
    });

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", clearPointer, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      sectionObserver.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", clearPointer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return <canvas className="celestial-backdrop" ref={canvasRef} aria-hidden="true" />;
}

export default CelestialBackdrop;
