"use client";

import { Check, Copy, Heart } from "lucide-react";
import { useState } from "react";

export function PixCard({ chave }: { chave: string }) {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(chave);
    } catch {
      const campo = document.createElement("textarea");
      campo.value = chave;
      document.body.appendChild(campo);
      campo.select();
      document.execCommand("copy");
      campo.remove();
    }
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  }

  return (
    <section className="lk-pix" aria-labelledby="lk-pix-titulo">
      <div className="lk-pix-topo">
        <Heart aria-hidden size={20} />
        <span>Apoie a série</span>
      </div>
      <h2 id="lk-pix-titulo" className="lk-pix-titulo">
        Gostou dos vídeos? Manda um Pix
      </h2>
      <p className="lk-pix-texto">
        Cada Pix ajuda a fazer o próximo episódio do NEXA: voz, música e horas de animação. Qualquer valor faz
        diferença.
      </p>
      <button type="button" className="lk-pix-botao" onClick={copiar} aria-live="polite">
        {copiado ? <Check aria-hidden size={20} /> : <Copy aria-hidden size={20} />}
        <span>{copiado ? "Chave copiada!" : "Copiar chave Pix"}</span>
      </button>
      <p className="lk-pix-chave">
        Chave (e-mail): <strong>{chave}</strong>
      </p>
    </section>
  );
}
