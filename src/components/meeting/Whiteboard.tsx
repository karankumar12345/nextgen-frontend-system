import { useRef, useEffect, useState, useCallback } from "react";
import {
  Pencil,
  Square,
  Circle,
  ArrowRight,
  Type,
  Eraser,
  Trash2,
} from "lucide-react";
import type { WhiteboardAction, WhiteboardTool } from "../../types/meeting";

const TOOLS: { tool: WhiteboardTool; icon: typeof Pencil; label: string }[] = [
  { tool: "pen", icon: Pencil, label: "Pen" },
  { tool: "rectangle", icon: Square, label: "Rectangle" },
  { tool: "circle", icon: Circle, label: "Circle" },
  { tool: "arrow", icon: ArrowRight, label: "Arrow" },
  { tool: "text", icon: Type, label: "Text" },
  { tool: "eraser", icon: Eraser, label: "Eraser" },
];

const COLORS = ["#ffffff", "#ef4444", "#3b82f6", "#22c55e", "#eab308", "#a855f7"];

type WhiteboardProps = {
  actions: WhiteboardAction[];
  userId: number;
  onDraw: (action: WhiteboardAction) => void;
  onClear: () => void;
  readOnly?: boolean;
};

function drawAction(ctx: CanvasRenderingContext2D, action: WhiteboardAction) {
  ctx.strokeStyle = action.tool === "eraser" ? "#1a1a2e" : action.color;
  ctx.fillStyle = action.color;
  ctx.lineWidth = action.lineWidth;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (action.tool === "pen" && action.points?.length) {
    ctx.beginPath();
    ctx.moveTo(action.points[0].x, action.points[0].y);
    action.points.forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.stroke();
  } else if (action.tool === "rectangle" && action.start && action.end) {
    const w = action.end.x - action.start.x;
    const h = action.end.y - action.start.y;
    ctx.strokeRect(action.start.x, action.start.y, w, h);
  } else if (action.tool === "circle" && action.start && action.end) {
    const rx = Math.abs(action.end.x - action.start.x) / 2;
    const ry = Math.abs(action.end.y - action.start.y) / 2;
    const cx = action.start.x + (action.end.x - action.start.x) / 2;
    const cy = action.start.y + (action.end.y - action.start.y) / 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else if (action.tool === "arrow" && action.start && action.end) {
    const { start, end } = action;
    const headLen = 12;
    const angle = Math.atan2(end.y - start.y, end.x - start.x);
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(end.x, end.y);
    ctx.lineTo(
      end.x - headLen * Math.cos(angle - Math.PI / 6),
      end.y - headLen * Math.sin(angle - Math.PI / 6)
    );
    ctx.moveTo(end.x, end.y);
    ctx.lineTo(
      end.x - headLen * Math.cos(angle + Math.PI / 6),
      end.y - headLen * Math.sin(angle + Math.PI / 6)
    );
    ctx.stroke();
  } else if (action.tool === "text" && action.start && action.text) {
    ctx.font = `${action.lineWidth * 6}px sans-serif`;
    ctx.fillText(action.text, action.start.x, action.start.y);
  } else if (action.tool === "eraser" && action.points?.length) {
    ctx.beginPath();
    ctx.moveTo(action.points[0].x, action.points[0].y);
    action.points.forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.stroke();
  }
}

export default function Whiteboard({
  actions,
  userId,
  onDraw,
  onClear,
  readOnly = false,
}: WhiteboardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [tool, setTool] = useState<WhiteboardTool>("pen");
  const [color, setColor] = useState("#ffffff");
  const [isDrawing, setIsDrawing] = useState(false);
  const currentPoints = useRef<{ x: number; y: number }[]>([]);
  const startPoint = useRef<{ x: number; y: number } | null>(null);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#1a1a2e";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    actions.forEach((a) => drawAction(ctx, a));
  }, [actions]);

  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      redraw();
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [redraw]);

  useEffect(() => {
    redraw();
  }, [redraw]);

  const getPos = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const finishAction = (action: WhiteboardAction) => {
    onDraw(action);
    currentPoints.current = [];
    startPoint.current = null;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (readOnly) return;
    setIsDrawing(true);
    const pos = getPos(e);
    startPoint.current = pos;
    currentPoints.current = [pos];

    if (tool === "text") {
      const text = prompt("Enter text:");
      if (text) {
        finishAction({
          id: crypto.randomUUID(),
          tool,
          color,
          lineWidth: 3,
          start: pos,
          text,
          userId,
        });
      }
      setIsDrawing(false);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || readOnly) return;
    const pos = getPos(e);
    currentPoints.current.push(pos);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    redraw();

    const preview: WhiteboardAction = {
      id: "preview",
      tool,
      color,
      lineWidth: tool === "eraser" ? 20 : 3,
      points: tool === "pen" || tool === "eraser" ? [...currentPoints.current] : undefined,
      start: startPoint.current!,
      end: pos,
      userId,
    };
    drawAction(ctx, preview);
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || readOnly || tool === "text") return;
    setIsDrawing(false);
    const pos = getPos(e);

    finishAction({
      id: crypto.randomUUID(),
      tool,
      color,
      lineWidth: tool === "eraser" ? 20 : 3,
      points:
        tool === "pen" || tool === "eraser"
          ? [...currentPoints.current]
          : undefined,
      start: startPoint.current!,
      end: pos,
      userId,
    });
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-gray-700">
      {!readOnly && (
        <div className="flex flex-wrap items-center gap-2 border-b border-gray-700 bg-gray-800 px-3 py-2">
          {TOOLS.map(({ tool: t, icon: Icon, label }) => (
            <button
              key={t}
              onClick={() => setTool(t)}
              title={label}
              className={`rounded-lg p-2 transition-colors ${
                tool === t
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:bg-gray-700 hover:text-white"
              }`}
            >
              <Icon size={18} />
            </button>
          ))}
          <div className="mx-2 h-6 w-px bg-gray-600" />
          {COLORS.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={`h-6 w-6 rounded-full border-2 ${
                color === c ? "border-white" : "border-transparent"
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
          <button
            onClick={onClear}
            title="Clear board"
            className="ml-auto rounded-lg p-2 text-red-400 hover:bg-gray-700"
          >
            <Trash2 size={18} />
          </button>
        </div>
      )}
      <div ref={containerRef} className="relative flex-1 bg-[#1a1a2e]">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 cursor-crosshair"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={() => setIsDrawing(false)}
        />
      </div>
    </div>
  );
}
