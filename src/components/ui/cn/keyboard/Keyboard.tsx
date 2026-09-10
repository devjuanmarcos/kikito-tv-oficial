"use client";
/**
 * Keyboard — teclado QWERTY visual que reage a teclas físicas de verdade
 * (`keydown`/`keyup` do documento, só enquanto o componente está visível)
 * e a clique/toque em cada tecla, com preview opcional da última tecla e
 * som mecânico opcional. Adaptado da Aceternity UI (ver
 * `docs/component-import/aceternity/PLAN.md`). Componente novo — diferente
 * de `keyboard-shortcuts` (lista textual de atalhos), grupo "display".
 *
 * Adaptações:
 * - `@tabler/icons-react` → SVG inline (mesmo conjunto simplificado já
 *   usado em `macbook-scroll`, 6px, sem lucide/tabler em `cn/`).
 * - Teclas (`bg-gray-100`/`text-neutral-700`): mantidas literais — mockup
 *   de teclado físico claro, mesma categoria de exceção do chassi do
 *   `macbook-scroll` (não deveria escurecer no tema dark do site, é uma
 *   "foto" de teclado, não uma superfície de UI). Pela mesma razão,
 *   `text-[5px]` (glifo gravado na keycap) e `rounded-[3.5px]`/`[4px]`
 *   (raio real de keycap) ficam abaixo da escala de tipografia/radius:
 *   é dimensão física do objeto, não escala de UI.
 * - Som: usa `/sounds/sound.ogg` (mesmo sprite do `terminal-typewriter`) —
 *   arquivo NÃO incluído no pacote (áudio real, fora do escopo de adaptar
 *   código). Com `enableSound=false` (default) não faz nenhuma tentativa
 *   de fetch; se o consumidor ligar e não tiver o arquivo, falha
 *   silenciosamente (já vinha com try/catch na origem).
 */
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { KeyboardProps } from "./keyboard.types";

// entrada/saída do preview da última tecla — spring de origem (Aceternity) 1:1.
const KEY_PREVIEW_SPRING = { type: "spring" as const, stiffness: 500, damping: 30, mass: 0.5 };

const SOUND_DOWN: Record<string, [number, number]> = {
  Escape: [2894, 113],
  F1: [3610, 98],
  F2: [4210, 90],
  F3: [4758, 90],
  F4: [5250, 100],
  F5: [5831, 105],
  F6: [6396, 105],
  F7: [6900, 105],
  F8: [7443, 111],
  F9: [7955, 91],
  F10: [8504, 105],
  F11: [9046, 94],
  F12: [9582, 96],
  Backquote: [12476, 100],
  Digit1: [12946, 96],
  Digit2: [13470, 95],
  Digit3: [13963, 100],
  Digit4: [14481, 102],
  Digit5: [14994, 94],
  Digit6: [15505, 109],
  Digit7: [15990, 97],
  Digit8: [16529, 92],
  Digit9: [17012, 103],
  Digit0: [17550, 87],
  Minus: [18052, 93],
  Equal: [18553, 89],
  Backspace: [19065, 110],
  Tab: [21734, 119],
  KeyQ: [22245, 95],
  KeyW: [22790, 89],
  KeyE: [23317, 83],
  KeyR: [23817, 92],
  KeyT: [24297, 92],
  KeyY: [24811, 93],
  KeyU: [25313, 95],
  KeyI: [25795, 91],
  KeyO: [26309, 84],
  KeyP: [26804, 83],
  BracketLeft: [27330, 85],
  BracketRight: [27883, 99],
  Backslash: [28393, 100],
  CapsLock: [31011, 126],
  KeyA: [31542, 85],
  KeyS: [32031, 88],
  KeyD: [32492, 85],
  KeyF: [32973, 87],
  KeyG: [33453, 94],
  KeyH: [33986, 93],
  KeyJ: [34425, 88],
  KeyK: [34932, 90],
  KeyL: [35410, 95],
  Semicolon: [35914, 95],
  Quote: [36428, 87],
  Enter: [36902, 117],
  ShiftLeft: [38136, 133],
  KeyZ: [38694, 80],
  KeyX: [39148, 76],
  KeyC: [39632, 95],
  KeyV: [40136, 94],
  KeyB: [40621, 107],
  KeyN: [41103, 90],
  KeyM: [41610, 93],
  Comma: [42110, 92],
  Period: [42594, 90],
  Slash: [43105, 95],
  ShiftRight: [43565, 137],
  Fn: [44251, 110],
  ControlLeft: [45327, 83],
  AltLeft: [45750, 82],
  MetaLeft: [46199, 100],
  Space: [51541, 144],
  MetaRight: [47929, 75],
  AltRight: [49329, 82],
  ArrowUp: [44251, 110],
  ArrowLeft: [49837, 88],
  ArrowDown: [50333, 90],
  ArrowRight: [50783, 111],
};
const SOUND_UP: Record<string, [number, number]> = Object.fromEntries(
  Object.entries(SOUND_DOWN).map(([k, [start, dur]]) => [k, [start + Math.round(dur * 1.1), Math.round(dur * 0.85)]])
);

const KEY_LABELS: Record<string, string> = {
  Escape: "esc",
  Backspace: "delete",
  Tab: "tab",
  Enter: "return",
  ShiftLeft: "shift",
  ShiftRight: "shift",
  ControlLeft: "control",
  ControlRight: "control",
  AltLeft: "option",
  AltRight: "option",
  MetaLeft: "command",
  MetaRight: "command",
  Space: "space",
  CapsLock: "caps",
  ArrowUp: "↑",
  ArrowDown: "↓",
  ArrowLeft: "←",
  ArrowRight: "→",
  Backquote: "`",
  Minus: "-",
  Equal: "=",
  BracketLeft: "[",
  BracketRight: "]",
  Backslash: "\\",
  Semicolon: ";",
  Quote: "'",
  Comma: ",",
  Period: ".",
  Slash: "/",
};
function keyLabel(code: string): string {
  if (KEY_LABELS[code]) return KEY_LABELS[code];
  if (code.startsWith("Key")) return code.slice(3);
  if (code.startsWith("Digit")) return code.slice(5);
  return code;
}

/* ── ícones mínimos (mesmo conjunto do macbook-scroll) ── */
const IBrightness = ({ up }: { up?: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-[6px] w-[6px]">
    <circle cx="12" cy="12" r="4" />
    {up ? (
      <path
        strokeLinecap="round"
        d="M12 2v3M12 19v3M4.2 4.2l2 2M17.8 17.8l2 2M2 12h3M19 12h3M4.2 19.8l2-2M17.8 6.2l2-2"
      />
    ) : (
      <path
        strokeLinecap="round"
        d="M12 4v1M12 19v1M6 6l.8.8M17.2 17.2l.8.8M4 12h1M19 12h1M6 18l.8-.8M17.2 6.8l.8-.8"
      />
    )}
  </svg>
);
const ITable = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-[6px] w-[6px]">
    <rect x="3" y="3" width="18" height="18" rx="1" />
    <path d="M3 9h18M3 15h18M9 3v18" />
  </svg>
);
const ISearch = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-[6px] w-[6px]">
    <circle cx="10" cy="10" r="6" />
    <path strokeLinecap="round" d="m20 20-4.3-4.3" />
  </svg>
);
const IMic = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-[6px] w-[6px]">
    <rect x="9" y="2" width="6" height="12" rx="3" />
    <path strokeLinecap="round" d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </svg>
);
const IMoon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[6px] w-[6px]">
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
  </svg>
);
const ITrackPrev = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[6px] w-[6px]">
    <path d="M6 5h2v14H6zM20 5v14l-9-7z" />
  </svg>
);
const ISkipForward = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[6px] w-[6px]">
    <path d="M5 5v14l9-7z" />
    <rect x="16" y="5" width="2" height="14" />
  </svg>
);
const ITrackNext = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[6px] w-[6px]">
    <path d="M2 5v14l9-7zM13 5v14l9-7z" />
  </svg>
);
const IVolume = ({ level }: { level: 0 | 1 | 2 }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    className="h-[6px] w-[6px]"
  >
    <path fill="currentColor" stroke="none" d="M4 9v6h4l5 4V5L8 9H4z" />
    {level >= 1 && <path d="M16.5 9.5a4 4 0 0 1 0 5" />}
    {level >= 2 && <path d="M19 7a8 8 0 0 1 0 10" />}
  </svg>
);
const IWorld = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-[6px] w-[6px]">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z" />
  </svg>
);
const ICommand = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-[6px] w-[6px]">
    <path d="M8 6a2 2 0 1 0-2 2h12a2 2 0 1 0-2-2v12a2 2 0 1 0 2-2H6a2 2 0 1 0 2 2z" />
  </svg>
);
const IChevronUp = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    className="h-[6px] w-[6px]"
  >
    <path d="m6 15 6-6 6 6" />
  </svg>
);
const ICaret = ({ dir }: { dir: "up" | "down" | "left" | "right" }) => {
  const points: Record<typeof dir, string> = {
    up: "12,6 18,16 6,16",
    down: "12,18 6,8 18,8",
    left: "6,12 16,6 16,18",
    right: "18,12 8,6 8,18",
  };
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-[6px] w-[6px]">
      <polygon points={points[dir]} />
    </svg>
  );
};
const OptionKey = ({ className }: { className?: string }) => (
  <svg fill="none" viewBox="0 0 32 32" className={className}>
    <rect stroke="currentColor" strokeWidth={2} x="18" y="5" width="10" height="2" />
    <polygon stroke="currentColor" strokeWidth={2} points="10.6,5 4,5 4,7 9.4,7 18.4,27 28,27 28,25 19.6,25" />
  </svg>
);

/* ── contexto: som + estado de tecla pressionada, compartilhado por todas as <Key> ── */
interface KeyboardCtxValue {
  playDown: (code: string) => void;
  playUp: (code: string) => void;
  pressedKeys: Set<string>;
  setPressed: (code: string) => void;
  setReleased: (code: string) => void;
  lastPressedKey: string | null;
}
const KeyboardCtx = createContext<KeyboardCtxValue | null>(null);
function useKeyboardCtx() {
  const ctx = useContext(KeyboardCtx);
  if (!ctx) throw new Error("useKeyboardCtx deve ser usado dentro de <Keyboard>");
  return ctx;
}

function KeyboardProvider({
  children,
  enableSound = false,
  containerRef,
}: {
  children: React.ReactNode;
  enableSound?: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioBufferRef = useRef<AudioBuffer | null>(null);
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [lastPressedKey, setLastPressedKey] = useState<string | null>(null);
  const [soundLoaded, setSoundLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!enableSound) return;
    (async () => {
      try {
        audioCtxRef.current = new AudioContext();
        const res = await fetch("/sounds/sound.ogg");
        if (!res.ok) return;
        audioBufferRef.current = await audioCtxRef.current.decodeAudioData(await res.arrayBuffer());
        setSoundLoaded(true);
      } catch {
        // sem o arquivo de som, degrada silenciosamente (ver comentário no topo do arquivo)
      }
    })();
    return () => {
      audioCtxRef.current?.close();
    };
  }, [enableSound]);

  const playFrom = useCallback(
    (table: Record<string, [number, number]>, code: string) => {
      if (!enableSound || !soundLoaded || !audioCtxRef.current || !audioBufferRef.current) return;
      const def = table[code];
      if (!def) return;
      if (audioCtxRef.current.state === "suspended") audioCtxRef.current.resume();
      const src = audioCtxRef.current.createBufferSource();
      src.buffer = audioBufferRef.current;
      src.connect(audioCtxRef.current.destination);
      src.start(0, def[0] / 1000, def[1] / 1000);
    },
    [enableSound, soundLoaded]
  );
  const playDown = useCallback((code: string) => playFrom(SOUND_DOWN, code), [playFrom]);
  const playUp = useCallback((code: string) => playFrom(SOUND_UP, code), [playFrom]);

  const setPressed = useCallback((code: string) => {
    setPressedKeys((prev) => new Set(prev).add(code));
    setLastPressedKey(code);
  }, []);
  const setReleased = useCallback((code: string) => {
    setPressedKeys((prev) => {
      const next = new Set(prev);
      next.delete(code);
      return next;
    });
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef]);

  useEffect(() => {
    if (!isVisible) return;
    const onDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      playDown(e.code);
      setPressed(e.code);
    };
    const onUp = (e: KeyboardEvent) => {
      playUp(e.code);
      setReleased(e.code);
    };
    document.addEventListener("keydown", onDown);
    document.addEventListener("keyup", onUp);
    return () => {
      document.removeEventListener("keydown", onDown);
      document.removeEventListener("keyup", onUp);
    };
  }, [isVisible, playDown, playUp, setPressed, setReleased]);

  const value = { playDown, playUp, pressedKeys, setPressed, setReleased, lastPressedKey };
  return <KeyboardCtx.Provider value={value}>{children}</KeyboardCtx.Provider>;
}

function KeystrokePreview() {
  const { lastPressedKey, pressedKeys } = useKeyboardCtx();
  const [displayKey, setDisplayKey] = useState<string | null>(null);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    if (!lastPressedKey) return;
    if (lastPressedKey === "Space" || lastPressedKey === "ShiftLeft" || lastPressedKey === "ShiftRight") {
      setDisplayKey(null);
      return;
    }
    setDisplayKey(keyLabel(lastPressedKey));
    setAnimKey((k) => k + 1);
  }, [lastPressedKey]);

  const isPressed = pressedKeys.size > 0;

  return (
    <div className="relative flex h-12 w-full items-center justify-center">
      <AnimatePresence mode="popLayout">
        {displayKey && (
          <motion.div
            key={animKey}
            layout
            initial={{ opacity: 0, scale: 0.5, y: 5 }}
            animate={{ opacity: 1, scale: isPressed ? 0.95 : 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -5 }}
            transition={KEY_PREVIEW_SPRING}
            className="absolute flex items-center justify-center rounded-(--radius-md) px-(--spacing-lg) py-(--spacing-sm) font-mono text-heading-05 font-black text-neutral-700"
          >
            <motion.span
              initial={{ opacity: 0, scale: 1.2, filter: "blur(10px)" }}
              animate={{ opacity: 0.6, scale: 1, filter: "blur(0px)" }}
              transition={{
                duration: 0.05,
              }} /* below scale minimum: blur-in do glifo, 0.05s de origem (Aceternity) 1:1 */
            >
              {displayKey}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Keyboard({ className, enableSound = false, showPreview = false }: KeyboardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <KeyboardProvider enableSound={enableSound} containerRef={containerRef}>
      <div
        ref={containerRef}
        className={cn("mx-auto w-fit [zoom:0.8] sm:[zoom:1.25] md:[zoom:1.5] lg:[zoom:1.75] xl:[zoom:2]", className)}
      >
        {showPreview && <KeystrokePreview />}
        <Keypad />
      </div>
    </KeyboardProvider>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">{children}</div>;
}

function Key({
  className,
  childrenClassName,
  containerClassName,
  children,
  keyCode,
}: {
  className?: string;
  childrenClassName?: string;
  containerClassName?: string;
  children?: React.ReactNode;
  keyCode?: string;
}) {
  const { playDown, playUp, pressedKeys, setPressed, setReleased } = useKeyboardCtx();
  const isPressed = keyCode ? pressedKeys.has(keyCode) : false;

  return (
    <div className={cn("rounded-[4px] p-[0.5px]", containerClassName)}>
      <button
        type="button"
        onMouseDown={() => {
          if (!keyCode) return;
          playDown(keyCode);
          setPressed(keyCode);
        }}
        onMouseUp={() => {
          if (!keyCode || !isPressed) return;
          playUp(keyCode);
          setReleased(keyCode);
        }}
        onMouseLeave={() => {
          if (keyCode && isPressed) setReleased(keyCode);
        }}
        className={cn(
          "flex h-6 w-6 cursor-pointer items-center justify-center rounded-[3.5px] bg-gray-100 shadow-[0px_0px_1px_0px_rgba(0,0,0,0.5),0px_1px_1px_0px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(255,255,255,1)_inset] transition-transform duration-75 active:scale-[0.98]",
          isPressed &&
            "scale-[0.98] bg-gray-100/80 shadow-[0px_0px_1px_0px_rgba(0,0,0,0.5),0px_1px_1px_0px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(255,255,255,0.5)]",
          className
        )}
      >
        <div
          className={cn(
            "flex h-full w-full flex-col items-center justify-center text-[5px] text-neutral-700",
            childrenClassName
          )}
        >
          {children}
        </div>
      </button>
    </div>
  );
}

function ModifierKey({
  className,
  containerClassName,
  children,
  keyCode,
}: {
  className?: string;
  containerClassName?: string;
  children?: React.ReactNode;
  keyCode?: string;
}) {
  const { playDown, playUp, pressedKeys, setPressed, setReleased } = useKeyboardCtx();
  const isPressed = keyCode ? pressedKeys.has(keyCode) : false;

  return (
    <div className={cn("rounded-[4px] p-[0.5px]", containerClassName)}>
      <button
        type="button"
        onMouseDown={() => {
          if (!keyCode) return;
          playDown(keyCode);
          setPressed(keyCode);
        }}
        onMouseUp={() => {
          if (!keyCode || !isPressed) return;
          playUp(keyCode);
          setReleased(keyCode);
        }}
        onMouseLeave={() => {
          if (keyCode && isPressed) setReleased(keyCode);
        }}
        className={cn(
          "flex h-6 w-6 cursor-pointer items-center justify-center rounded-[3.5px] bg-gray-100 shadow-[0px_0px_1px_0px_rgba(0,0,0,0.5),0px_1px_1px_0px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(255,255,255,1)_inset] transition-transform duration-75 active:scale-[0.98]",
          isPressed &&
            "scale-[0.98] bg-gray-100/80 shadow-[0px_0px_1px_0px_rgba(0,0,0,0.5),0px_1px_1px_0px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(255,255,255,0.5)]",
          className
        )}
      >
        <div className="flex h-full w-full flex-col items-start justify-between p-1 text-[5px] text-neutral-700">
          {children}
        </div>
      </button>
    </div>
  );
}

function Keypad() {
  return (
    <div className="h-full w-fit rounded-xl bg-neutral-200 p-1 shadow-sm ring-1 shadow-black/5 ring-black/5">
      <Row>
        <Key
          keyCode="Escape"
          containerClassName="rounded-tl-xl"
          className="w-10 rounded-tl-lg"
          childrenClassName="items-start justify-end pb-[2px] pl-[4px]"
        >
          <span>esc</span>
        </Key>
        <Key keyCode="F1">
          <IBrightness />
          <span className="mt-1">F1</span>
        </Key>
        <Key keyCode="F2">
          <IBrightness up />
          <span className="mt-1">F2</span>
        </Key>
        <Key keyCode="F3">
          <ITable />
          <span className="mt-1">F3</span>
        </Key>
        <Key keyCode="F4">
          <ISearch />
          <span className="mt-1">F4</span>
        </Key>
        <Key keyCode="F5">
          <IMic />
          <span className="mt-1">F5</span>
        </Key>
        <Key keyCode="F6">
          <IMoon />
          <span className="mt-1">F6</span>
        </Key>
        <Key keyCode="F7">
          <ITrackPrev />
          <span className="mt-1">F7</span>
        </Key>
        <Key keyCode="F8">
          <ISkipForward />
          <span className="mt-1">F8</span>
        </Key>
        <Key keyCode="F9">
          <ITrackNext />
          <span className="mt-1">F9</span>
        </Key>
        <Key keyCode="F10">
          <IVolume level={0} />
          <span className="mt-1">F10</span>
        </Key>
        <Key keyCode="F11">
          <IVolume level={1} />
          <span className="mt-1">F11</span>
        </Key>
        <Key keyCode="F12">
          <IVolume level={2} />
          <span className="mt-1">F12</span>
        </Key>
        <Key containerClassName="rounded-tr-xl" className="rounded-tr-lg">
          <div className="h-4 w-4 rounded-full bg-gradient-to-b from-neutral-300 via-neutral-200 to-neutral-300 p-px">
            <div className="h-full w-full rounded-full bg-neutral-100" />
          </div>
        </Key>
      </Row>

      <Row>
        {(
          [
            ["~", "`", "Backquote"],
            ["!", "1", "Digit1"],
            ["@", "2", "Digit2"],
            ["#", "3", "Digit3"],
            ["$", "4", "Digit4"],
            ["%", "5", "Digit5"],
            ["^", "6", "Digit6"],
            ["&", "7", "Digit7"],
            ["*", "8", "Digit8"],
            ["(", "9", "Digit9"],
            [")", "0", "Digit0"],
            ["—", "_", "Minus"],
            ["+", "=", "Equal"],
          ] as const
        ).map(([top, bottom, code]) => (
          <Key key={code} keyCode={code}>
            <span>{top}</span>
            <span>{bottom}</span>
          </Key>
        ))}
        <Key keyCode="Backspace" className="w-10" childrenClassName="items-end justify-end pr-[4px] pb-[2px]">
          <span>delete</span>
        </Key>
      </Row>

      <Row>
        <Key keyCode="Tab" className="w-10" childrenClassName="items-start justify-end pb-[2px] pl-[4px]">
          <span>tab</span>
        </Key>
        {["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"].map((letter) => (
          <Key key={letter} keyCode={`Key${letter}`}>
            {letter}
          </Key>
        ))}
        <Key keyCode="BracketLeft">
          <span>{"{"}</span>
          <span>{"["}</span>
        </Key>
        <Key keyCode="BracketRight">
          <span>{"}"}</span>
          <span>{"]"}</span>
        </Key>
        <Key keyCode="Backslash">
          <span>{"|"}</span>
          <span>{"\\"}</span>
        </Key>
      </Row>

      <Row>
        <Key keyCode="CapsLock" className="w-[2.8rem]" childrenClassName="items-start justify-end pb-[2px] pl-[4px]">
          <span>caps lock</span>
        </Key>
        {["A", "S", "D", "F", "G", "H", "J", "K", "L"].map((letter) => (
          <Key key={letter} keyCode={`Key${letter}`}>
            {letter}
          </Key>
        ))}
        <Key keyCode="Semicolon">
          <span>:</span>
          <span>;</span>
        </Key>
        <Key keyCode="Quote">
          <span>{'"'}</span>
          <span>{"'"}</span>
        </Key>
        <Key keyCode="Enter" className="w-[2.85rem]" childrenClassName="items-end justify-end pr-[4px] pb-[2px]">
          <span>return</span>
        </Key>
      </Row>

      <Row>
        <Key keyCode="ShiftLeft" className="w-[3.65rem]" childrenClassName="items-start justify-end pb-[2px] pl-[4px]">
          <span>shift</span>
        </Key>
        {["Z", "X", "C", "V", "B", "N", "M"].map((letter) => (
          <Key key={letter} keyCode={`Key${letter}`}>
            {letter}
          </Key>
        ))}
        <Key keyCode="Comma">
          <span>{"<"}</span>
          <span>,</span>
        </Key>
        <Key keyCode="Period">
          <span>{">"}</span>
          <span>.</span>
        </Key>
        <Key keyCode="Slash">
          <span>?</span>
          <span>/</span>
        </Key>
        <Key keyCode="ShiftRight" className="w-[3.65rem]" childrenClassName="items-end justify-end pr-[4px] pb-[2px]">
          <span>shift</span>
        </Key>
      </Row>

      <Row>
        <ModifierKey keyCode="Fn" containerClassName="rounded-bl-xl" className="rounded-bl-lg">
          <span>fn</span>
          <IWorld />
        </ModifierKey>
        <ModifierKey keyCode="ControlLeft">
          <IChevronUp />
          <span>control</span>
        </ModifierKey>
        <ModifierKey keyCode="AltLeft">
          <OptionKey className="h-[6px] w-[6px]" />
          <span>option</span>
        </ModifierKey>
        <ModifierKey keyCode="MetaLeft" className="w-8">
          <ICommand />
          <span>command</span>
        </ModifierKey>
        <Key keyCode="Space" className="w-[8.2rem]" />
        <ModifierKey keyCode="MetaRight" className="w-8">
          <ICommand />
          <span>command</span>
        </ModifierKey>
        <ModifierKey keyCode="AltRight">
          <OptionKey className="h-[6px] w-[6px]" />
          <span>option</span>
        </ModifierKey>
        <div className="flex h-6 w-[4.9rem] items-center justify-end rounded-[4px] p-[0.5px]">
          <Key keyCode="ArrowLeft" className="h-6 w-6">
            <ICaret dir="left" />
          </Key>
          <div className="flex flex-col">
            <Key keyCode="ArrowUp" className="h-3 w-6">
              <ICaret dir="up" />
            </Key>
            <Key keyCode="ArrowDown" className="h-3 w-6">
              <ICaret dir="down" />
            </Key>
          </div>
          <Key keyCode="ArrowRight" containerClassName="rounded-br-xl" className="h-6 w-6 rounded-br-lg">
            <ICaret dir="right" />
          </Key>
        </div>
      </Row>
    </div>
  );
}
