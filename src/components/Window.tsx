import React, { useEffect, useState } from "react";
import { motion, useDragControls } from "motion/react";
import { X, Minus, Square, Maximize2 } from "lucide-react";
import { useStore } from "../store/useStore";
import clsx from "clsx";
interface WindowProps {
  id: string;
  title: string;
  children: React.ReactNode;
  initialWidth?: number;
  initialHeight?: number;
}
export const Window: React.FC<WindowProps> = ({
  id,
  title,
  children,
  initialWidth = 800,
  initialHeight = 600,
}) => {
  const {
    windows,
    activeWindowId,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    focusWindow,
  } = useStore();
  const state = windows.find((window) => window.id === id);
  const [viewport, setViewport] = useState({
    width: innerWidth,
    height: innerHeight,
  });
  useEffect(() => {
    const resize = () =>
      setViewport({ width: innerWidth, height: innerHeight });
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  const controls = useDragControls();
  if (!state || state.minimized) return null;
  const compact = viewport.width <= 760;
  const width = compact
    ? viewport.width - 16
    : state.maximized
      ? viewport.width - 90
      : Math.min(initialWidth, viewport.width - 118);
  const height = compact
    ? viewport.height - 114
    : state.maximized
      ? viewport.height - 110
      : Math.min(initialHeight, viewport.height - 132);
  const left = compact
    ? 8
    : state.maximized
      ? 76
      : Math.max(78, (viewport.width - width) / 2);
  const top = compact ? 44 : state.maximized ? 38 : 66;
  return (
    <motion.div
      role="region"
      aria-label={`${title} window`}
      drag={!compact && !state.maximized}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragConstraints={{
        left: 76 - left,
        right: Math.max(0, viewport.width - width - left - 12),
        top: 36 - top,
        bottom: Math.max(0, viewport.height - height - top - 76),
      }}
      initial={{ scale: 0.94, opacity: 0, y: 15 }}
      animate={{
        scale: 1,
        opacity: 1,
        width,
        height,
        x: state.maximized || compact ? 0 : undefined,
        y: state.maximized || compact ? 0 : undefined,
        borderRadius: 10,
      }}
      exit={{ scale: 0.96, opacity: 0 }}
      transition={{ duration: 0.2 }}
      style={{ position: "fixed", zIndex: state.zIndex + 20, top, left }}
      onPointerDown={() => focusWindow(id)}
      className={clsx(
        "ubuntu-window flex flex-col overflow-hidden border border-white/15",
        activeWindowId === id && "is-focused",
      )}
    >
      <div
        className="workspace-titlebar"
        onDoubleClick={() => !compact && maximizeWindow(id)}
        onPointerDown={(event) => {
          if (
            !(event.target as HTMLElement).closest("button") &&
            !compact &&
            !state.maximized
          )
            controls.start(event);
          focusWindow(id);
        }}
      >
        <span>{title}</span>
        <div>
          <button
            aria-label={`Minimize ${title}`}
            onClick={() => minimizeWindow(id)}
          >
            <Minus size={15} />
          </button>
          <button
            aria-label={`${state.maximized ? "Restore" : "Maximize"} ${title}`}
            onClick={() => maximizeWindow(id)}
          >
            {state.maximized ? <Square size={13} /> : <Maximize2 size={14} />}
          </button>
          <button
            className="workspace-close"
            aria-label={`Close ${title}`}
            onClick={() => closeWindow(id)}
          >
            <X size={15} />
          </button>
        </div>
      </div>
      <div className="workspace-window-content">{children}</div>
    </motion.div>
  );
};
