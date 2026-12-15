'use client';

import { useState, type FormEvent } from 'react';

const DESTINO = 'eduardo@ssys.ia.br';
const ENDPOINT = `https://formsubmit.co/ajax/${DESTINO}`;
const WHATSAPP =
  'https://wa.me/5531992650324?text=' +
  encodeURIComponent('Oi, quero conhecer a Valéria, agente de compras da SSYS.');

type Estado = 'parado' | 'enviando' | 'enviado' | 'erro';

export default function ValeriaPage() {
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [opcao, setOpcao] = useState('Conversa de 15 minutos');
  const [armadilha, setArmadilha] = useState('');
  const [estado, setEstado] = useState<Estado>('parado');

  const assunto = `Valéria, ${opcao.toLowerCase()}`;

  // Alternativa caso o envio direto falhe: abre o e-mail do visitante ja preenchido.
  function linkEmail() {
    const corpo = [
      `Nome: ${nome}`,
      `WhatsApp: ${whatsapp}`,
      `E-mail: ${email}`,
      `Empresa: ${empresa}`,
      `Opção: ${opcao}`,
    ].join('\n');
    return (
      `mailto:${DESTINO}?subject=` +
      encodeURIComponent(assunto) +
      '&body=' +
      encodeURIComponent(corpo)
    );
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    if (estado === 'enviando') return;
    setEstado('enviando');
    try {
      const resposta = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          Nome: nome,
          WhatsApp: whatsapp,
          'E-mail': email,
          Empresa: empresa,
          'Opção': opcao,
          _subject: `Lead da landing: ${assunto}`,
          _replyto: email,
          _template: 'table',
          _honey: armadilha,
        }),
      });
      const dados = await resposta.json().catch(() => null);
      const ok = resposta.ok && dados !== null && String(dados.success) === 'true';
      setEstado(ok ? 'enviado' : 'erro');
    } catch {
      setEstado('erro');
    }
  }

  const campo =
    'w-full rounded-xl border border-white/25 bg-transparent px-4 py-3 text-white placeholder-white/50 outline-none focus:border-white/60';

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center px-6 py-20">
      <p className="text-sm uppercase tracking-widest opacity-70">SSYS Tecnologia</p>
      <h1 className="mt-4 text-5xl font-bold leading-tight">Oi, eu sou a Valéria.</h1>
      <p className="mt-6 text-xl leading-relaxed opacity-90">
        Eu sou a agente de compras da SSYS para construtoras. Acompanho cada
        cotação e cada requisição de compra, e sinalizo pedido parado e item
        que precisa de atenção, antes de virar problema na obra.
      </p>
      <div className="mt-10 overflow-hidden rounded-2xl border border-white/15 bg-black">
        <video
          className="block aspect-video w-full"
          controls
          preload="metadata"
          playsInline
          poster="/valeria-video-capa.jpg"
          aria-label="Vídeo de apresentação da Valéria, agente de compras da SSYS"
        >
          <source src="/valeria-video.mp4" type="video/mp4" />
        </video>
      </div>
      <ul className="mt-8 space-y-3 text-lg opacity-90">
        <li>Acompanho as cotações com fornecedores, do pedido à resposta.</li>
        <li>Organizo as requisições de compra das obras.</li>
        <li>Sinalizo pedidos parados e itens que precisam de atenção.</li>
      </ul>

      {estado === 'enviado' ? (
        <div className="mt-12 rounded-2xl border border-white/25 p-8" role="status">
          <p className="text-2xl font-semibold">Recebido, {nome.split(' ')[0]}.</p>
          <p className="mt-3 text-lg opacity-90">
            Seus dados chegaram para a equipe da SSYS. Vamos falar com você pelo
            WhatsApp ou e-mail informado.
          </p>
        </div>
      ) : (
        <form onSubmit={enviar} className="mt-12 space-y-4">
          <p className="text-lg font-semibold">Preencha e escolha como quer conhecer</p>
          <input className={campo} placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
          <input className={campo} type="tel" placeholder="Telefone WhatsApp" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} required />
          <input className={campo} type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className={campo} placeholder="Nome da empresa" value={empresa} onChange={(e) => setEmpresa(e.target.value)} required />
          <input
            type="text"
            name="_honey"
            value={armadilha}
            onChange={(e) => setArmadilha(e.target.value)}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <div className="flex flex-col gap-3 sm:flex-row">
            {['Conversa de 15 minutos', 'Demonstração por e-mail'].map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => setOpcao(o)}
                aria-pressed={opcao === o}
                className={
                  opcao === o
                    ? 'flex-1 rounded-full bg-white px-6 py-3 font-semibold text-black'
                    : 'flex-1 rounded-full border border-white/40 px-6 py-3 font-semibold'
                }
              >
                {o}
              </button>
            ))}
          </div>
          <button
            type="submit"
            disabled={estado === 'enviando'}
            className="w-full rounded-full bg-white px-6 py-4 font-semibold text-black disabled:opacity-60"
          >
            {estado === 'enviando' ? 'Enviando...' : 'Enviar'}
          </button>
          {estado === 'erro' && (
            <p className="text-base" role="alert">
              Não consegui enviar agora. Tente de novo ou{' '}
              <a href={linkEmail()} className="underline underline-offset-4">
                envie por e-mail
              </a>
              .
            </p>
          )}
        </form>
      )}

      <div className="mt-8 border-t border-white/15 pt-8">
        <p className="text-base opacity-80">Prefere falar direto com a gente?</p>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-white/40 px-6 py-4 font-semibold transition hover:border-white"
        >
          Chamar no WhatsApp
        </a>
      </div>
    </main>
  );
}
