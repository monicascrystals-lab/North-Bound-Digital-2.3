import { useEffect, useRef } from "react";

const interactiveSelector = [
  "a",
  "button",
  "input",
  "select",
  "textarea",
  "[role='button']",
  "[role='link']",
  "[data-cursor-interactive]",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

function CustomCursor() {
  const cursorRef = useRef(null);
  const sparkleRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isEnabled = false;

    function updateCursorMode() {
      isEnabled = finePointer.matches && !reducedMotion.matches;
      document.documentElement.classList.toggle("custom-cursor-enabled", isEnabled);

      if (!isEnabled) {
        cursorRef.current?.classList.remove("is-visible", "is-hovering");
      }
    }

    function handlePointerMove(event) {
      if (!isEnabled) return;

      sparkleRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;

      cursorRef.current.classList.add("is-visible");
      cursorRef.current.classList.toggle(
        "is-hovering",
        Boolean(event.target.closest(interactiveSelector)),
      );

    }

    function hideCursor() {
      cursorRef.current?.classList.remove("is-visible");
    }

    updateCursorMode();
    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", hideCursor);
    finePointer.addEventListener?.("change", updateCursorMode);
    reducedMotion.addEventListener?.("change", updateCursorMode);

    return () => {
      document.documentElement.classList.remove("custom-cursor-enabled");
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", hideCursor);
      finePointer.removeEventListener?.("change", updateCursorMode);
      reducedMotion.removeEventListener?.("change", updateCursorMode);
    };
  }, []);

  return (
    <div className="custom-cursor" ref={cursorRef} aria-hidden="true">
      <span className="custom-cursor-sparkle" ref={sparkleRef}>✦</span>
    </div>
  );
}

export default CustomCursor;
