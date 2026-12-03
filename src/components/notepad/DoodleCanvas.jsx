import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

function drawStroke(ctx, stroke, width, height) {
  const pts = stroke.points || [];
  if (!pts.length) return;
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = Math.max(1, (stroke.width || 0.005) * width);
  if (stroke.tool === "eraser") {
    ctx.globalCompositeOperation = "destination-out";
    ctx.strokeStyle = "rgba(0,0,0,1)";
  } else {
    ctx.strokeStyle = stroke.color || "#3a322b";
  }
  ctx.beginPath();
  ctx.moveTo(pts[0].x * width, pts[0].y * height);
  if (pts.length === 1) {
    ctx.lineTo(pts[0].x * width + 0.01, pts[0].y * height);
  } else if (pts.length === 2) {
    ctx.lineTo(pts[1].x * width, pts[1].y * height);
  } else {
    for (let i = 1; i < pts.length - 1; i += 1) {
      const mx = ((pts[i].x + pts[i + 1].x) / 2) * width;
      const my = ((pts[i].y + pts[i + 1].y) / 2) * height;
      ctx.quadraticCurveTo(pts[i].x * width, pts[i].y * height, mx, my);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last.x * width, last.y * height);
  }
  ctx.stroke();
  ctx.restore();
}

export default function DoodleCanvas({ strokes, onChange, tool, color, size, paperClass }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const liveRef = useRef(null);
  const [dims, setDims] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => setDims({ width: el.clientWidth, height: el.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !dims.width || !dims.height) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(dims.width * dpr);
    canvas.height = Math.round(dims.height * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, dims.width, dims.height);
    (strokes || []).forEach((s) => drawStroke(ctx, s, dims.width, dims.height));
    if (liveRef.current) drawStroke(ctx, liveRef.current, dims.width, dims.height);
  }, [strokes, dims]);

  useEffect(() => {
    redraw();
  }, [redraw]);

  const pointFrom = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)),
    };
  };

  const handleDown = (e) => {
    e.preventDefault();
    canvasRef.current.setPointerCapture(e.pointerId);
    const strokeTool = tool === "eraser" ? "eraser" : "pen";
    liveRef.current = {
      tool: strokeTool,
      color: strokeTool === "eraser" ? undefined : color,
      width: strokeTool === "eraser" ? size * 3 : size,
      points: [pointFrom(e)],
    };
    redraw();
  };

  const handleMove = (e) => {
    if (!liveRef.current) return;
    const point = pointFrom(e);
    const pts = liveRef.current.points;
    const last = pts[pts.length - 1];
    if (Math.abs(point.x - last.x) < 0.0015 && Math.abs(point.y - last.y) < 0.0015) return;
    liveRef.current = { ...liveRef.current, points: [...pts, point] };
    redraw();
  };

  const handleUp = () => {
    if (!liveRef.current) return;
    const finished = liveRef.current;
    liveRef.current = null;
    onChange([...(strokes || []), finished]);
  };

  return (
    <div ref={wrapRef} className={`absolute inset-0 ${paperClass || ""}`}>
      <canvas
        ref={canvasRef}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerUp={handleUp}
        onPointerCancel={handleUp}
        className="block w-full h-full touch-none cursor-crosshair"
      />
    </div>
  );
}