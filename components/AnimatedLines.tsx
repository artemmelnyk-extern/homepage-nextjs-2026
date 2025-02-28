import { useEffect, useRef } from "react";

const AnimatedLines: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return; // ✅ Prevent errors if `canvas` is null
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      if (!canvas) return; // ✅ Additional safety check
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    let lines: { points: { x: number; y: number }[]; color: string; speed: number }[] = [];

    function init() {
      lines = [];
      for (let i = 0; i < 15; i++) {
        lines.push({
          points: [],
          color: `hsl(${Math.random() * 360}, 80%, 60%)`,
          speed: Math.random() * 2 + 1
        });
        for (let j = 0; j < 20; j++) {
          if (!canvas) return; // ✅ Ensure `canvas` is not null
          lines[i].points.push({ x: j * 20, y: canvas.height / 2 + Math.sin(j) * 40 });
        }
      }
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      lines.forEach(line => {
        ctx.strokeStyle = line.color;
        ctx.lineWidth = 2;
        ctx.beginPath();

        line.points.forEach((point, index) => {
          let yOffset = Math.sin(Date.now() * 0.001 + index * 0.5) * 20;
          point.y = canvas.height / 2 + yOffset;
          ctx.lineTo(point.x, point.y);
        });

        ctx.stroke();
        line.points.forEach(point => point.x += line.speed);
        if (line.points[0].x > canvas.width) {
          line.points.shift();
          line.points.push({ x: 0, y: canvas.height / 2 });
        }
      });

      requestAnimationFrame(animate);
    }

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas(); // ✅ Initialize correctly
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: -1 }}
    />
  );
};

export default AnimatedLines;
