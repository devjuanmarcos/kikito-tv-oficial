"use client";
/**
 * TerminalTypewriter — janela de terminal que "digita" comandos sozinha
 * (char a char, jitter aleatório), com highlight de sintaxe bash e som
 * mecânico opcional. Adaptado da Aceternity UI (ver `docs/component-import/
 * aceternity/PLAN.md`).
 *
 * Decisão novo-vs-variant vs. `cn/terminal-block` (já existente): aquele é
 * DECLARATIVO — recebe `lines: TerminalLine[]` prontas, com um `animate`
 * booleano simples (revela linha a linha). Este componente SIMULA a
 * digitação de verdade (delay por comando, tokeniza e colore bash em tempo
 * real, executa outputs em sequência) — mecanismo genuinamente diferente,
 * não um `animate` a mais.
 *
 * Cores: mesmo achado/fix aplicado em `terminal-block` nesta mesma sessão —
 * o corpo do terminal é `bg-[#0d1117]` SEMPRE escuro (não seria escuro o
 * suficiente com `bg-graphite-2`/`bg-base` do tema), então o texto dentro
 * dele usa literais claros fixos (`text-neutral-200/400`), não
 * `text-foreground`/`text-muted` (que invertem com o tema e ficariam quase
 * pretos sobre o fundo quase preto em light mode). Tokens de bash usam os
 * tokens de intent (já confirmados vívidos nos 2 temas): command=success,
 * flag=info, string=warning, number=violet, operator=danger, path=patina,
 * variable=rose, comment=faint.
 */
import { useEffect, useMemo, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { TerminalTypewriterProps } from "./terminal-typewriter.types";

// Sprite de som por tecla (mesmos offsets/durações da origem) — precisa de
// `/sounds/sound.ogg` no projeto consumidor (ver comentário em useKeySound).
const KEY_SOUNDS_DOWN: Record<string, [number, number]> = {
  A: [31542, 85],
  B: [40621, 107],
  C: [39632, 95],
  D: [32492, 85],
  E: [23317, 83],
  F: [32973, 87],
  G: [33453, 94],
  H: [33986, 93],
  I: [25795, 91],
  J: [34425, 88],
  K: [34932, 90],
  L: [35410, 95],
  M: [41610, 93],
  N: [41103, 90],
  O: [26309, 84],
  P: [26804, 83],
  Q: [22245, 95],
  R: [23817, 92],
  S: [32031, 88],
  T: [24297, 92],
  U: [25313, 95],
  V: [40136, 94],
  W: [22790, 89],
  X: [39148, 76],
  Y: [24811, 93],
  Z: [38694, 80],
  " ": [51541, 144],
  "-": [42594, 90],
  "@": [23317, 83],
  "/": [42594, 90],
  ".": [42594, 90],
  ":": [42594, 90],
  "0": [26309, 84],
  "1": [25313, 95],
  "2": [23317, 83],
  "3": [23817, 92],
  "4": [24297, 92],
  "5": [24811, 93],
  "6": [25313, 95],
  "7": [25795, 91],
  "8": [26309, 84],
  "9": [26804, 83],
  Enter: [19065, 110],
};
const KEY_SOUNDS_UP: Record<string, [number, number]> = Object.fromEntries(
  Object.entries(KEY_SOUNDS_DOWN).map(([k, [start, dur]]) => [
    k,
    [start + Math.round(dur * 0.9), Math.round(dur * 0.85)],
  ])
);

type TokenType = "command" | "flag" | "string" | "number" | "operator" | "path" | "variable" | "comment" | "default";
interface Token {
  type: TokenType;
  value: string;
}

function tokenizeBash(text: string): Token[] {
  const tokens: Token[] = [];
  const words = text.split(/(\s+)/);
  let isFirstWord = true;

  for (const word of words) {
    if (/^\s+$/.test(word)) {
      tokens.push({ type: "default", value: word });
      continue;
    }
    if (word.startsWith("#")) {
      tokens.push({ type: "comment", value: word });
      continue;
    }
    if (word.startsWith("$")) {
      tokens.push({ type: "variable", value: word });
      isFirstWord = false;
      continue;
    }
    if (word.startsWith("--") || word.startsWith("-")) {
      tokens.push({ type: "flag", value: word });
      isFirstWord = false;
      continue;
    }
    if (/^["'].*["']$/.test(word)) {
      tokens.push({ type: "string", value: word });
      isFirstWord = false;
      continue;
    }
    if (/^\d+$/.test(word)) {
      tokens.push({ type: "number", value: word });
      isFirstWord = false;
      continue;
    }
    if (/^[|>&<]+$/.test(word)) {
      tokens.push({ type: "operator", value: word });
      isFirstWord = true;
      continue;
    }
    if (word.includes("/") || word.startsWith(".") || word.startsWith("~")) {
      tokens.push({ type: "path", value: word });
      isFirstWord = false;
      continue;
    }
    if (isFirstWord) {
      tokens.push({ type: "command", value: word });
      isFirstWord = false;
      continue;
    }
    tokens.push({ type: "default", value: word });
  }
  return tokens;
}

const TOKEN_CLS: Record<TokenType, string> = {
  command: "text-success",
  flag: "text-info",
  string: "text-warning",
  number: "text-violet",
  operator: "text-danger",
  path: "text-patina",
  variable: "text-rose",
  comment: "text-faint",
  default: "text-neutral-300",
};

function SyntaxHighlightedText({ text }: { text: string }) {
  const tokens = tokenizeBash(text);
  return (
    <>
      {tokens.map((token, i) => (
        <span key={i} className={TOKEN_CLS[token.type]}>
          {token.value}
        </span>
      ))}
    </>
  );
}

interface TerminalLine {
  type: "command" | "output";
  content: string;
}

function useInView(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false);
  const triggered = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || triggered.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          setInView(true);
          triggered.current = true;
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

function useKeySound(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);
  const bufferRef = useRef<AudioBuffer | null>(null);
  const readyRef = useRef(false);

  useEffect(() => {
    if (!enabled) return;
    (async () => {
      try {
        ctxRef.current = new AudioContext();
        const res = await fetch("/sounds/sound.ogg");
        if (!res.ok) return;
        bufferRef.current = await ctxRef.current.decodeAudioData(await res.arrayBuffer());
        readyRef.current = true;
      } catch {
        // sem arquivo de som, degrada silenciosamente (ver comentário no tipo do componente)
      }
    })();
    return () => {
      void ctxRef.current?.close();
    };
  }, [enabled]);

  const playSound = (sound: [number, number] | undefined) => {
    if (!readyRef.current || !ctxRef.current || !bufferRef.current || !sound) return;
    if (ctxRef.current.state === "suspended") ctxRef.current.resume();
    const src = ctxRef.current.createBufferSource();
    src.buffer = bufferRef.current;
    src.connect(ctxRef.current.destination);
    src.start(0, sound[0] / 1000, sound[1] / 1000);
  };

  const down = (key: string) => playSound(KEY_SOUNDS_DOWN[key.toUpperCase()] || KEY_SOUNDS_DOWN[key]);
  const up = (key: string) => playSound(KEY_SOUNDS_UP[key.toUpperCase()] || KEY_SOUNDS_UP[key]);
  return { down, up };
}

export function TerminalTypewriter({
  commands = ["npx kikitocn init"],
  outputs = {},
  username = "kikito",
  className,
  typingSpeed = 50,
  delayBetweenCommands = 800,
  initialDelay = 500,
  enableSound = false,
}: TerminalTypewriterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef);
  const { down, up } = useKeySound(enableSound);

  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [currentText, setCurrentText] = useState("");
  const [commandIdx, setCommandIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [outputIdx, setOutputIdx] = useState(-1);
  const [phase, setPhase] = useState<"idle" | "typing" | "executing" | "outputting" | "pausing" | "done">("idle");
  const [cursorVisible, setCursorVisible] = useState(true);

  const currentCommand = commands[commandIdx] || "";
  const currentOutputs = useMemo(() => outputs[commandIdx] || [], [outputs, commandIdx]);
  const isLastCommand = commandIdx === commands.length - 1;

  useEffect(() => {
    if (!inView || phase !== "idle") return;
    const t = setTimeout(() => setPhase("typing"), initialDelay);
    return () => clearTimeout(t);
  }, [inView, phase, initialDelay]);

  useEffect(() => {
    if (phase !== "typing") return;
    if (charIdx < currentCommand.length) {
      const char = currentCommand[charIdx];
      down(char);
      const t = setTimeout(
        () => {
          up(char);
          setCurrentText(currentCommand.slice(0, charIdx + 1));
          setCharIdx((c) => c + 1);
        },
        typingSpeed + Math.random() * 30
      );
      return () => clearTimeout(t);
    }
    down("Enter");
    const t = setTimeout(() => {
      up("Enter");
      setPhase("executing");
    }, 80);
    return () => clearTimeout(t);
  }, [phase, charIdx, currentCommand, typingSpeed, down, up]);

  useEffect(() => {
    if (phase !== "executing") return;
    setLines((prev) => [...prev, { type: "command", content: currentCommand }]);
    setCurrentText("");
    if (currentOutputs.length > 0) {
      setOutputIdx(0);
      setPhase("outputting");
    } else if (isLastCommand) {
      setPhase("done");
    } else {
      setPhase("pausing");
    }
  }, [phase, currentCommand, currentOutputs.length, isLastCommand]);

  useEffect(() => {
    if (phase !== "outputting") return;
    if (outputIdx >= 0 && outputIdx < currentOutputs.length) {
      const t = setTimeout(() => {
        setLines((prev) => [...prev, { type: "output", content: currentOutputs[outputIdx] }]);
        setOutputIdx((i) => i + 1);
      }, 150);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setPhase(isLastCommand ? "done" : "pausing"), 300);
    return () => clearTimeout(t);
  }, [phase, outputIdx, currentOutputs, isLastCommand]);

  useEffect(() => {
    if (phase !== "pausing") return;
    const t = setTimeout(() => {
      setCharIdx(0);
      setOutputIdx(-1);
      setCommandIdx((c) => c + 1);
      setPhase("typing");
    }, delayBetweenCommands);
    return () => clearTimeout(t);
  }, [phase, delayBetweenCommands]);

  useEffect(() => {
    const interval = setInterval(() => setCursorVisible((v) => !v), 530);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = contentRef.current.scrollHeight;
  }, [lines, phase]);

  const prompt = (
    <span className="text-faint">
      <span className="text-patina">{username}</span>
      <span className="text-success">:</span>
      <span className="text-info">~</span>
      <span className="text-faint">$</span>{" "}
    </span>
  );

  return (
    <div ref={containerRef} className={cn("mx-auto w-full max-w-xl font-mono text-body-caption", className)}>
      <div className="overflow-hidden rounded-(--radius-lg) border-(length:--border-width-hairline) border-rule shadow-2xl">
        {/* bg-graphite-2: mesma titlebar do terminal-block, reage ao tema normalmente */}
        <div className="flex items-center gap-(--spacing-sm) bg-graphite-2 px-(--spacing-lg) py-(--spacing-sm)">
          <div className="flex items-center gap-(--spacing-xs)">
            <span className="h-3 w-3 rounded-full bg-danger/70" />
            <span className="h-3 w-3 rounded-full bg-warning/70" />
            <span className="h-3 w-3 rounded-full bg-success/70" />
          </div>
          <div className="flex-1 text-center">
            <span className="truncate text-body-caption text-faint">{username} — bash</span>
          </div>
          <div className="w-[52px]" />
        </div>

        {/* bg-[#0d1117]: mesma exceção documentada em terminal-block — corpo sempre escuro */}
        <div
          ref={contentRef}
          className="no-visible-scrollbar h-80 overflow-y-auto bg-[#0d1117] p-(--spacing-lg) font-mono"
        >
          {lines.map((line, i) => (
            <div key={i} className="leading-relaxed whitespace-pre-wrap">
              {line.type === "command" ? (
                <span>
                  {prompt}
                  <SyntaxHighlightedText text={line.content} />
                </span>
              ) : (
                <span className="text-neutral-400">{line.content}</span>
              )}
            </div>
          ))}

          {phase === "typing" && (
            <div className="leading-relaxed whitespace-pre-wrap">
              {prompt}
              <SyntaxHighlightedText text={currentText} />
              <span className="ml-0.5 inline-block h-4 w-2 bg-neutral-200 align-middle" />
            </div>
          )}

          {(phase === "done" || phase === "pausing" || phase === "outputting") && (
            <div className="leading-relaxed whitespace-pre-wrap">
              {prompt}
              <span
                className={cn(
                  "ml-0.5 inline-block h-4 w-2 bg-neutral-200 align-middle transition-opacity duration-100",
                  !cursorVisible && "opacity-0"
                )}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
