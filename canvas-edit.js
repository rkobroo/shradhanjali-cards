/* canvas-edit.js — Canva-style direct text editing for the card & certificate editors.
 *
 * Tap/click a text element to select it, drag to move, drag a corner handle
 * (or use the toolbar ±) to resize, double-click / ✎ to type, and pick a
 * font, weight, alignment or colour from the floating toolbar.
 *
 * Everything is applied as inline styles on the text element, so the PNG/PDF
 * exports keep the exact same result.
 */
(function () {
  "use strict";

  const FONTS = [
    { label: "Theme font", value: "" },
    { label: "Kokila", value: "'Kokila','Mangal','Nirmala UI',serif" },
    { label: "Mangal", value: "'Mangal','Nirmala UI',serif" },
    { label: "Nirmala UI", value: "'Nirmala UI','Segoe UI',sans-serif" },
    { label: "Segoe UI", value: "'Segoe UI',system-ui,sans-serif" },
    { label: "Georgia", value: "Georgia,'Times New Roman',serif" },
    { label: "Arial", value: "Arial,Helvetica,sans-serif" }
  ];

  const CSS = `
    .ce-layer { position: absolute; z-index: 25; pointer-events: none; overflow: visible; }
    .ce-box {
      position: absolute; border: 2px solid #e8c873; border-radius: 3px;
      box-shadow: 0 0 0 1px rgba(0,0,0,.4), 0 0 0 4px rgba(232,200,115,.14);
      pointer-events: none;
    }
    .ce-label {
      position: absolute; left: -2px; top: -23px; padding: 4px 7px; border-radius: 5px;
      background: #e8c873; color: #17130a; font: 700 10px/1 "Segoe UI", system-ui, sans-serif;
      letter-spacing: .5px; text-transform: uppercase; white-space: nowrap;
    }
    .ce-handle {
      position: absolute; width: 15px; height: 15px; box-sizing: border-box;
      background: #fff; border: 2px solid #b8912f; border-radius: 50%;
      pointer-events: auto; touch-action: none;
    }
    .ce-handle.nw { left: -8px; top: -8px; cursor: nwse-resize; }
    .ce-handle.ne { right: -8px; top: -8px; cursor: nesw-resize; }
    .ce-handle.sw { left: -8px; bottom: -8px; cursor: nesw-resize; }
    .ce-handle.se { right: -8px; bottom: -8px; cursor: nwse-resize; }

    .ce-toolbar {
      position: absolute; display: flex; align-items: center; gap: 5px; flex-wrap: wrap;
      max-width: calc(100% - 8px); padding: 6px 8px; z-index: 30;
      background: rgba(23,26,34,.97); color: #ece7db;
      border: 1px solid rgba(232,200,115,.55); border-radius: 11px;
      box-shadow: 0 14px 34px rgba(0,0,0,.55);
      font: 13px "Segoe UI", system-ui, sans-serif;
      pointer-events: auto; backdrop-filter: blur(6px);
      transform: translateZ(0);
    }
    .ce-toolbar[hidden] { display: none; }
    .ce-btn {
      width: 28px; height: 28px; padding: 0; display: grid; place-items: center;
      background: #12151d; color: #ece7db; border: 1px solid #2a3040; border-radius: 7px;
      font: inherit; font-size: 13px; cursor: pointer; transition: .15s;
    }
    .ce-btn:hover { border-color: #c9a24a; }
    .ce-btn.active { background: rgba(201,162,74,.18); border-color: #c9a24a; color: #e8c873; }
    .ce-btn.ce-done { background: linear-gradient(135deg, #e8c873, #c9a24a); color: #17130a; border: 0; font-weight: 800; }
    .ce-font {
      height: 28px; max-width: 108px; padding: 0 5px; cursor: pointer;
      background: #12151d; color: #ece7db; border: 1px solid #2a3040; border-radius: 7px;
      font: 12px "Segoe UI", system-ui, sans-serif;
    }
    .ce-size { display: flex; align-items: center; gap: 2px; }
    .ce-num {
      width: 46px; height: 28px; padding: 0 2px; text-align: center;
      background: #12151d; color: #ece7db; border: 1px solid #2a3040; border-radius: 7px;
      font: 12px "Segoe UI", system-ui, sans-serif;
    }
    .ce-color {
      width: 28px; height: 28px; padding: 2px; cursor: pointer;
      background: #12151d; border: 1px solid #2a3040; border-radius: 7px;
    }
    .ce-sep { width: 1px; height: 20px; background: #2a3040; margin: 0 1px; }
    @media (max-width: 560px) {
      .ce-toolbar {
        gap: 4px; padding: 5px; flex-wrap: nowrap; overflow-x: auto;
        scrollbar-width: none; -ms-overflow-style: none;
      }
      .ce-toolbar::-webkit-scrollbar { display: none; }
      .ce-btn { width: 26px; height: 26px; flex: 0 0 auto; }
      .ce-font { max-width: 86px; flex: 0 0 auto; }
      .ce-color { width: 26px; height: 26px; flex: 0 0 auto; }
      .ce-size { flex: 0 0 auto; }
      .ce-sep { flex: 0 0 auto; }
      .ce-handle { width: 18px; height: 18px; }
      .ce-handle.nw { left: -10px; top: -10px; }
      .ce-handle.ne { right: -10px; top: -10px; }
      .ce-handle.sw { left: -10px; bottom: -10px; }
      .ce-handle.se { right: -10px; bottom: -10px; }
    }
  `;

  let cssAdded = false;
  function injectCSS() {
    if (cssAdded) return;
    cssAdded = true;
    const s = document.createElement("style");
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function rgbToHex(rgb) {
    const m = String(rgb).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (!m) return "#000000";
    return "#" + [1, 2, 3].map(i => Number(m[i]).toString(16).padStart(2, "0")).join("");
  }

  function attach(cfg) {
    const frame = cfg.frame;
    const stage = cfg.stage;
    const designWidth = cfg.width;
    const items = cfg.items;
    const state = cfg.state;
    if (!state.layout) state.layout = {};
    const layout = state.layout;

    injectCSS();
    const stageWrap = stage.parentElement;
    stageWrap.style.position = "relative";

    const layer = document.createElement("div");
    layer.className = "ce-layer";

    const box = document.createElement("div");
    box.className = "ce-box";
    box.hidden = true;
    const boxLabel = document.createElement("div");
    boxLabel.className = "ce-label";
    box.appendChild(boxLabel);
    ["nw", "ne", "sw", "se"].forEach(dir => {
      const h = document.createElement("div");
      h.className = "ce-handle " + dir;
      h.dataset.dir = dir;
      box.appendChild(h);
    });

    const tool = document.createElement("div");
    tool.className = "ce-toolbar";
    tool.hidden = true;
    tool.innerHTML = `
      <button type="button" class="ce-btn ce-edit" title="Edit text">✎</button>
      <select class="ce-font" title="Text type">
        ${FONTS.map(f => `<option value="${f.value.replace(/"/g, "&quot;")}">${f.label}</option>`).join("")}
      </select>
      <div class="ce-size">
        <button type="button" class="ce-btn ce-minus" title="Smaller">−</button>
        <input class="ce-num" type="number" min="6" max="400" step="1" title="Text size">
        <button type="button" class="ce-btn ce-plus" title="Bigger">+</button>
      </div>
      <span class="ce-sep"></span>
      <button type="button" class="ce-btn ce-b" title="Bold"><b>B</b></button>
      <button type="button" class="ce-btn ce-i" title="Italic"><i>I</i></button>
      <button type="button" class="ce-btn ce-al" data-align="left" title="Align left">L</button>
      <button type="button" class="ce-btn ce-al" data-align="center" title="Align centre">C</button>
      <button type="button" class="ce-btn ce-al" data-align="right" title="Align right">R</button>
      <input class="ce-color" type="color" title="Text colour">
      <button type="button" class="ce-btn ce-reset" title="Reset this text">↺</button>
      <button type="button" class="ce-btn ce-done" title="Done">✓</button>
    `;

    layer.appendChild(box);
    layer.appendChild(tool);
    stageWrap.appendChild(layer);

    let selected = null;
    let editing = false;
    let drag = null;
    let resize = null;
    let lastTap = { key: null, t: 0 };
    let destroyed = false;

    const elFor = item => {
      const list = frame.contentDocument.querySelectorAll(item.sel);
      return list[item.index || 0] || null;
    };
    const itemFor = el => items.find(it => {
      const m = elFor(it);
      return m && (m === el || m.contains(el));
    }) || null;
    const scale = () => {
      const w = frame.getBoundingClientRect().width;
      return w ? w / designWidth : 1;
    };
    const baseSize = el => {
      const v = parseFloat(el.dataset.ceBase || "");
      if (v) return v;
      const b = parseFloat(getComputedStyle(el).fontSize) || 20;
      el.dataset.ceBase = String(b);
      return b;
    };
    const entry = key => (layout[key] = layout[key] || {});

    function applyItem(item, el) {
      if (!el) el = elFor(item);
      if (!el) return;
      const st = layout[item.key] || {};
      const base = baseSize(el);
      const sc = st.scale && st.scale !== 1 ? st.scale : 1;
      el.style.fontSize = sc === 1 ? "" : (base * sc).toFixed(2) + "px";
      el.style.position = st.x || st.y ? "relative" : "";
      el.style.left = st.x ? st.x.toFixed(2) + "px" : "";
      el.style.top = st.y ? st.y.toFixed(2) + "px" : "";
      el.style.fontFamily = st.font || "";
      el.style.fontWeight = st.bold ? "800" : "";
      el.style.fontStyle = st.italic ? "italic" : "";
      el.style.textAlign = st.align || "";
      if (st.color) {
        el.style.color = st.color;
        el.dataset.ceColor = "1";
      } else if (el.dataset.ceColor) {
        el.style.color = "";
        delete el.dataset.ceColor;
      }
      el.style.outline = "none";
    }

    function applyAll() {
      items.forEach(it => applyItem(it));
      if (selected) {
        syncTool();
        updateBox();
      }
    }

    function updateLayer() {
      layer.style.left = stage.offsetLeft + "px";
      layer.style.top = stage.offsetTop + "px";
      layer.style.width = stage.clientWidth + "px";
      layer.style.height = stage.clientHeight + "px";
      updateBox();
    }

    function updateBox() {
      if (destroyed) return;
      const el = selected && elFor(selected);
      if (!el || !el.isConnected) {
        box.hidden = true;
        tool.hidden = true;
        return;
      }
      const sc = scale();
      const r = el.getBoundingClientRect();
      const X = r.left * sc;
      const Y = r.top * sc;
      const W = Math.max(2, r.width * sc);
      const H = Math.max(2, r.height * sc);
      box.hidden = false;
      box.style.left = (X - 2) + "px";
      box.style.top = (Y - 2) + "px";
      box.style.width = (W + 4) + "px";
      box.style.height = (H + 4) + "px";
      boxLabel.textContent = selected.label || selected.key;

      tool.hidden = false;
      const tw = tool.offsetWidth;
      const th = tool.offsetHeight;
      if (layer.clientWidth < 620) {
        tool.style.left = "4px";
        tool.style.top = Math.max(4, layer.clientHeight - th - 6) + "px";
        return;
      }
      const maxL = Math.max(4, layer.clientWidth - tw - 4);
      tool.style.left = clamp(X + W / 2 - tw / 2, 4, maxL) + "px";
      let top = Y - th - 9;
      if (top < 4) top = Y + H + 9;
      if (top + th > layer.clientHeight - 4) {
        top = Math.max(4, Math.min(layer.clientHeight - th - 4, Y - th - 9));
      }
      tool.style.top = top + "px";
    }

    function setActive(sel, on) {
      const b = tool.querySelector(sel);
      if (b) b.classList.toggle("active", !!on);
    }

    function syncTool() {
      if (!selected) return;
      const el = elFor(selected);
      if (!el) return;
      const st = layout[selected.key] || {};
      tool.querySelector(".ce-font").value = st.font || "";
      tool.querySelector(".ce-num").value = Math.round(baseSize(el) * (st.scale || 1));
      setActive(".ce-b", st.bold);
      setActive(".ce-i", st.italic);
      tool.querySelectorAll(".ce-al").forEach(b => {
        b.classList.toggle("active", (st.align || "center") === b.dataset.align);
      });
      tool.querySelector(".ce-color").value = st.color || rgbToHex(getComputedStyle(el).color);
      tool.querySelector(".ce-edit").classList.toggle("active", editing);
    }

    function select(item, opts) {
      if (destroyed) return;
      if (editing) stopEditing();
      selected = item;
      applyItem(item);
      if (!opts || !opts.keepEditing) {
        const el = elFor(item);
        if (el) {
          el.setAttribute("contenteditable", "false");
          el.style.cursor = "move";
        }
      }
      updateBox();
      syncTool();
    }

    function startEditing() {
      if (!selected) return;
      const el = elFor(selected);
      if (!el) return;
      editing = true;
      items.forEach(it => {
        const e = elFor(it);
        if (e) e.setAttribute("contenteditable", e === el ? "true" : "false");
      });
      el.style.cursor = "text";
      el.focus({ preventScroll: true });
      const doc = frame.contentDocument;
      const sel = doc.getSelection && doc.getSelection();
      if (sel) {
        const range = doc.createRange();
        range.selectNodeContents(el);
        range.collapse(false);
        sel.removeAllRanges();
        sel.addRange(range);
      }
      syncTool();
    }

    function stopEditing() {
      if (!selected) {
        editing = false;
        return;
      }
      const el = elFor(selected);
      if (el) {
        el.setAttribute("contenteditable", "false");
        el.style.cursor = "move";
      }
      editing = false;
      syncTool();
    }

    function deselect() {
      stopEditing();
      selected = null;
      box.hidden = true;
      tool.hidden = true;
      syncTool();
    }

    function setScale(next) {
      if (!selected) return;
      const el = elFor(selected);
      if (!el) return;
      const st = entry(selected.key);
      st.scale = clamp(next, 0.25, 4);
      applyItem(selected, el);
      syncTool();
      updateBox();
      cfg.onChange && cfg.onChange();
    }

    // ---- toolbar actions -------------------------------------------------
    tool.querySelector(".ce-edit").addEventListener("click", () => {
      if (editing) stopEditing();
      else startEditing();
    });

    tool.querySelector(".ce-font").addEventListener("change", e => {
      if (!selected) return;
      const st = entry(selected.key);
      st.font = e.target.value;
      applyItem(selected, elFor(selected));
      syncTool();
      updateBox();
      cfg.onChange && cfg.onChange();
    });

    tool.querySelector(".ce-plus").addEventListener("click", () => {
      if (!selected) return;
      const el = elFor(selected);
      const st = entry(selected.key);
      const px = baseSize(el) * (st.scale || 1) + 2;
      setScale(px / baseSize(el));
    });
    tool.querySelector(".ce-minus").addEventListener("click", () => {
      if (!selected) return;
      const el = elFor(selected);
      const st = entry(selected.key);
      const px = baseSize(el) * (st.scale || 1) - 2;
      setScale(px / baseSize(el));
    });
    tool.querySelector(".ce-num").addEventListener("change", e => {
      if (!selected) return;
      const el = elFor(selected);
      const px = parseFloat(e.target.value);
      if (!px || px < 4) { syncTool(); return; }
      setScale(px / baseSize(el));
    });

    tool.querySelector(".ce-b").addEventListener("click", () => {
      if (!selected) return;
      const st = entry(selected.key);
      st.bold = !st.bold;
      applyItem(selected, elFor(selected));
      syncTool();
      updateBox();
      cfg.onChange && cfg.onChange();
    });
    tool.querySelector(".ce-i").addEventListener("click", () => {
      if (!selected) return;
      const st = entry(selected.key);
      st.italic = !st.italic;
      applyItem(selected, elFor(selected));
      syncTool();
      updateBox();
      cfg.onChange && cfg.onChange();
    });
    tool.querySelectorAll(".ce-al").forEach(b => {
      b.addEventListener("click", () => {
        if (!selected) return;
        const st = entry(selected.key);
        st.align = b.dataset.align;
        applyItem(selected, elFor(selected));
        syncTool();
        cfg.onChange && cfg.onChange();
      });
    });
    tool.querySelector(".ce-color").addEventListener("input", e => {
      if (!selected) return;
      const st = entry(selected.key);
      st.color = e.target.value;
      applyItem(selected, elFor(selected));
      syncTool();
      cfg.onChange && cfg.onChange();
    });
    tool.querySelector(".ce-reset").addEventListener("click", () => {
      if (!selected) return;
      delete layout[selected.key];
      applyItem(selected, elFor(selected));
      if (cfg.onReset) cfg.onReset();
      applyAll();
      syncTool();
      updateBox();
      cfg.onChange && cfg.onChange();
    });
    tool.querySelector(".ce-done").addEventListener("click", deselect);

    // Keep focus (and caret) inside the iframe while pressing toolbar buttons.
    tool.addEventListener("pointerdown", e => {
      if (e.target.closest("input, select")) return;
      e.preventDefault();
    });

    // ---- selecting / moving / editing ------------------------------------
    items.forEach(item => {
      const el = elFor(item);
      if (!el) return;
      el.dataset.ceKey = item.key;
      el.style.cursor = "move";
      el.setAttribute("contenteditable", "false");

      el.addEventListener("pointerdown", e => {
        if (destroyed) return;
        if (editing && selected === item) return; // place caret normally
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        if (editing) stopEditing();
        select(item);
        const st = layout[item.key] || {};
        drag = {
          item: item, el: el,
          sx: e.clientX, sy: e.clientY,
          ox: st.x || 0, oy: st.y || 0,
          moved: false, id: e.pointerId
        };
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
      });

      el.addEventListener("pointermove", e => {
        if (!drag || drag.el !== el) return;
        const sdx = e.clientX - drag.sx;
        const sdy = e.clientY - drag.sy;
        if (!drag.moved && Math.hypot(sdx, sdy) < Math.max(4, 6 / scale())) return;
        drag.moved = true;
        const st = entry(item.key);
        st.x = drag.ox + sdx;
        st.y = drag.oy + sdy;
        applyItem(item, el);
        updateBox();
      });

      const endDrag = e => {
        if (!drag || drag.el !== el) return;
        const moved = drag.moved;
        drag = null;
        try { el.releasePointerCapture(e.pointerId); } catch (_) {}
        if (!moved) {
          const now = Date.now();
          const isTouch = e.pointerType === "touch";
          const isDouble = lastTap.key === item.key && now - lastTap.t < 420;
          if (isTouch || isDouble) startEditing();
          lastTap = { key: item.key, t: now };
        }
        cfg.onChange && cfg.onChange();
      };
      el.addEventListener("pointerup", endDrag);
      el.addEventListener("pointercancel", endDrag);

      el.addEventListener("input", () => {
        cfg.onInput && cfg.onInput(item.key, el);
      });
    });

    // Click empty space on the card → deselect.
    const doc = frame.contentDocument;
    const onDocPointerDown = e => {
      const item = itemFor(e.target);
      if (!item) deselect();
    };
    doc.addEventListener("pointerdown", onDocPointerDown, true);

    const onDocKeyDown = e => {
      if (e.key === "Escape") {
        e.preventDefault();
        if (editing) stopEditing();
        else deselect();
      }
    };
    doc.addEventListener("keydown", onDocKeyDown);

    const onParentPointerDown = e => {
      if (e.target && e.target.closest && e.target.closest(".ce-layer")) return;
      deselect();
    };
    document.addEventListener("pointerdown", onParentPointerDown, true);

    // ---- resize handles --------------------------------------------------
    box.querySelectorAll(".ce-handle").forEach(handle => {
      handle.addEventListener("pointerdown", e => {
        if (!selected) return;
        e.preventDefault();
        e.stopPropagation();
        const el = elFor(selected);
        const st = entry(selected.key);
        resize = {
          key: selected.key, el: el,
          sx: e.clientX, sy: e.clientY,
          start: st.scale || 1,
          base: baseSize(el),
          dir: handle.dataset.dir,
          id: e.pointerId
        };
        try { handle.setPointerCapture(e.pointerId); } catch (_) {}
      });
      handle.addEventListener("pointermove", e => {
        if (!resize || resize.key !== (selected && selected.key)) return;
        const dx = e.clientX - resize.sx;
        const dy = e.clientY - resize.sy;
        const xdir = resize.dir.includes("e") ? 1 : -1;
        const ydir = resize.dir.includes("s") ? 1 : -1;
        const delta = (dx * xdir + dy * ydir) / 2;
        const factor = clamp(1 + delta / (resize.base * 3), 0.2, 5);
        const st = entry(resize.key);
        st.scale = clamp(resize.start * factor, 0.25, 4);
        applyItem(selected, resize.el);
        syncTool();
        updateBox();
      });
      const stopResize = () => {
        if (!resize) return;
        resize = null;
        cfg.onChange && cfg.onChange();
      };
      handle.addEventListener("pointerup", stopResize);
      handle.addEventListener("pointercancel", stopResize);
    });

    // ---- keep overlay aligned -------------------------------------------
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateLayer) : null;
    if (ro) ro.observe(stage);
    window.addEventListener("resize", updateLayer);

    // iframe document styles: no default focus ring, drag-friendly.
    const s = doc.createElement("style");
    s.textContent = `
      [data-ce-key] { outline: none !important; touch-action: none; caret-color: #c9a24a; }
      [data-ce-key][contenteditable="false"] { -webkit-user-select: none; user-select: none; }
      [data-ce-key][contenteditable="true"] { touch-action: auto; -webkit-user-select: text; user-select: text; cursor: text !important; }
    `;
    doc.head.appendChild(s);

    applyAll();
    updateLayer();
    setTimeout(updateLayer, 60);
    setTimeout(updateLayer, 300);

    return {
      reapply: applyAll,
      refreshBase: function () {
        items.forEach(it => {
          const el = elFor(it);
          if (!el) return;
          el.style.fontSize = "";
          delete el.dataset.ceBase;
        });
        applyAll();
      },
      selectKey: function (key) {
        const item = items.find(i => i.key === key);
        if (item) select(item);
      },
      startEditing: startEditing,
      deselect: deselect,
      refresh: updateLayer,
      get selectedKey() { return selected ? selected.key : null; },
      destroy: function () {
        destroyed = true;
        if (ro) ro.disconnect();
        window.removeEventListener("resize", updateLayer);
        document.removeEventListener("pointerdown", onParentPointerDown, true);
        if (doc) {
          doc.removeEventListener("pointerdown", onDocPointerDown, true);
          doc.removeEventListener("keydown", onDocKeyDown);
        }
        layer.remove();
      }
    };
  }

  window.CanvasEdit = { attach: attach, fonts: FONTS };
})();
