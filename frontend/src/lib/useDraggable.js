import { useEffect, useRef, useState } from "react";

/**
 * Small draggable helper for absolutely-positioned elements inside a container.
 * Returns refs + inline style. Works with mouse dragging (like the legacy JS).
 */
export function useDraggable({ minTop = 60 } = {}) {
  const dragRef = useRef(null);
  const containerRef = useRef(null);
  const [pos, setPos] = useState({ left: null, top: null });

  useEffect(() => {
    const el = dragRef.current;
    const container = containerRef.current;
    if (!el || !container) return;

    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    function onMouseDown(e) {
      const target = e.target;
      if (target instanceof HTMLElement && target.closest("[data-no-drag]")) return;
      isDragging = true;
      el.style.cursor = "grabbing";
      const rect = el.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
    }

    function onMouseMove(e) {
      if (!isDragging) return;
      const areaRect = container.getBoundingClientRect();
      const reportRect = el.getBoundingClientRect();

      let x = e.clientX - areaRect.left - offsetX;
      let y = e.clientY - areaRect.top - offsetY;

      x = Math.max(0, Math.min(x, areaRect.width - reportRect.width));
      y = Math.max(minTop, Math.min(y, areaRect.height - reportRect.height));

      setPos({ left: x, top: y });
    }

    function onMouseUp() {
      if (!isDragging) return;
      isDragging = false;
      el.style.cursor = "grab";
    }

    el.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
    return () => {
      el.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };
  }, [minTop]);

  const style = {
    left: pos.left == null ? undefined : `${pos.left}px`,
    top: pos.top == null ? undefined : `${pos.top}px`
  };

  return { dragRef, containerRef, style };
}


