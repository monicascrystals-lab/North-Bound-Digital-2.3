import { useEffect, useRef, useState } from "react";
import EchoText from "./EchoText.jsx";

function EchoHeading({ text }) {
  const frameRef = useRef(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || hasEnteredView) return undefined;

    if (!("IntersectionObserver" in window)) {
      setHasEnteredView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setHasEnteredView(true);
        observer.disconnect();
      },
      { threshold: 0.15 },
    );

    observer.observe(frame);
    return () => observer.disconnect();
  }, [hasEnteredView]);

  return (
    <span ref={frameRef} className="echo-heading-frame">
      {hasEnteredView ? (
        <EchoText
          text={text}
          direction="up"
          lag={0.2}
          fade={0.7}
          duration={750}
          echoes={10}
          echoColors={["var(--echo-heading-near)", "var(--echo-heading-far)"]}
          color="inherit"
          fontSize="inherit"
          fontWeight="inherit"
          mode="entrance"
          clickBurst={false}
          className="echo-heading-text echo-heading-echo"
        />
      ) : (
        text
      )}
    </span>
  );
}

export default EchoHeading;
