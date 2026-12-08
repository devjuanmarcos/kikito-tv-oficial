import Image from "next/image";

import { createDefaultMetadata } from "@/lib/metadata";

import { PixCard } from "./_components/PixCard";

const PIX = "jncontatojn@gmail.com";

const REDES = [
  {
    nome: "Instagram",
    usuario: "@kikitotvoficial",
    descricao: "Episódios do NEXA toda semana",
    href: "https://www.instagram.com/kikitotvoficial",
    icone: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    nome: "TikTok",
    usuario: "@kikitotvoficial",
    descricao: "Vote no que acontece na próxima parte",
    href: "https://www.tiktok.com/@kikitotvoficial",
    icone: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
        <path d="M16.6 3c.4 2.2 1.8 3.7 4 4v3.1c-1.5 0-2.9-.4-4-1.2v6.3c0 3.2-2.6 5.8-5.8 5.8S5 18.4 5 15.2s2.6-5.8 5.8-5.8c.3 0 .6 0 .9.1v3.2a2.7 2.7 0 1 0 1.9 2.6V3h3z" />
      </svg>
    ),
  },
];

export async function generateMetadata() {
  return createDefaultMetadata(
    "Kikito TV — links",
    "NEXA, a série do curandeiro Kikito: Instagram, TikTok e Pix para apoiar os episódios.",
    "/img/links/nexa-ep03.jpg"
  );
}

export default function LinksPage() {
  return (
    <main className="lk">
      <style>{`
        .lk {
          min-height: 100vh;
          background: radial-gradient(ellipse at top, color-mix(in oklch, var(--ks-primary) 18%, transparent), transparent 60%), var(--ks-lacquer);
          color: var(--ks-text);
          display: flex;
          justify-content: center;
          padding: clamp(2rem, 6vw, 4rem) 1rem 3rem;
        }
        .lk-coluna { width: 100%; max-width: 440px; display: flex; flex-direction: column; gap: 1rem; }
        .lk-perfil { display: flex; flex-direction: column; align-items: center; text-align: center; gap: .5rem; margin-bottom: .5rem; }
        .lk-avatar { width: 96px; height: 96px; border-radius: 999px; object-fit: cover; object-position: top; border: 3px solid var(--ks-kinpaku); }
        .lk-nome { font-size: 1.5rem; font-weight: 700; letter-spacing: -.01em; }
        .lk-bio { color: var(--ks-text-muted); font-size: .95rem; line-height: 1.5; max-width: 34ch; }

        .lk-pix { background: var(--ks-kinpaku); color: var(--ks-kinpaku-fg, #111); border-radius: 20px; padding: 1.25rem; display: flex; flex-direction: column; gap: .6rem; box-shadow: 0 10px 30px -12px color-mix(in oklch, var(--ks-kinpaku) 70%, transparent); }
        .lk-pix-topo { display: flex; align-items: center; gap: .4rem; font-size: .72rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
        .lk-pix-titulo { font-size: 1.35rem; font-weight: 800; line-height: 1.15; }
        .lk-pix-texto { font-size: .92rem; line-height: 1.45; opacity: .9; }
        .lk-pix-botao { display: flex; align-items: center; justify-content: center; gap: .5rem; width: 100%; padding: .95rem 1rem; border-radius: 14px; border: 0; cursor: pointer; font-size: 1.05rem; font-weight: 800; background: var(--ks-lacquer-deep); color: var(--ks-text); transition: transform .15s ease; }
        .lk-pix-botao:hover { transform: translateY(-1px); }
        .lk-pix-botao:active { transform: scale(.98); }
        .lk-pix-chave { font-size: .82rem; text-align: center; word-break: break-all; }

        .lk-link { display: flex; align-items: center; gap: .9rem; padding: .95rem 1rem; border-radius: 16px; background: var(--ks-lacquer-raised); border: 1px solid var(--ks-rule); color: var(--ks-text); text-decoration: none; transition: border-color .15s ease, transform .15s ease; }
        .lk-link:hover { border-color: var(--ks-primary); transform: translateY(-1px); }
        .lk-link-icone { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; background: var(--ks-lacquer-sunken); flex-shrink: 0; }
        .lk-link-nome { font-weight: 700; }
        .lk-link-desc { font-size: .85rem; color: var(--ks-text-muted); }

        .lk-episodio { display: flex; gap: .9rem; align-items: center; padding: .75rem; border-radius: 16px; background: var(--ks-lacquer-raised); border: 1px solid var(--ks-rule); }
        .lk-episodio img { border-radius: 10px; object-fit: cover; }
        .lk-episodio-tag { font-size: .7rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--ks-kinpaku); }
        .lk-rodape { text-align: center; font-size: .8rem; color: var(--ks-text-muted); margin-top: 1rem; }
        .lk-rodape a { color: inherit; }
      `}</style>

      <div className="lk-coluna">
        <header className="lk-perfil">
          <Image
            className="lk-avatar"
            src="/img/links/nexa-ep03.jpg"
            alt="NEXA, episódio 3"
            width={96}
            height={96}
            priority
          />
          <h1 className="lk-nome">Kikito TV</h1>
          <p className="lk-bio">
            NEXA: a série do curandeiro que a guilda expulsou. Ciência real, RPG e você decide o próximo episódio.
          </p>
        </header>

        <PixCard chave={PIX} />

        {REDES.map((r) => (
          <a key={r.nome} className="lk-link" href={r.href} target="_blank" rel="noopener noreferrer">
            <span className="lk-link-icone">{r.icone}</span>
            <span>
              <span className="lk-link-nome">
                {r.nome} · {r.usuario}
              </span>
              <br />
              <span className="lk-link-desc">{r.descricao}</span>
            </span>
          </a>
        ))}

        <div className="lk-episodio">
          <Image src="/img/links/nexa-ep03.jpg" alt="Capa do episódio 3 do NEXA" width={72} height={128} />
          <div>
            <div className="lk-episodio-tag">Último episódio</div>
            <div className="lk-link-nome">NEXA · EP 03 · A Montanha</div>
            <div className="lk-link-desc">O chefe da mina quase esmagou os dois. Comenta A ou B!</div>
          </div>
        </div>

        <p className="lk-rodape">
          <a href="https://kikitotv.com.br">kikitotv.com.br</a>
        </p>
      </div>
    </main>
  );
}
