'use client';

import { useState, type FormEvent } from 'react';

export default function ValeriaPage() {
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [opcao, setOpcao] = useState('Conversa de 15 minutos');

  function enviar(e: FormEvent) {
    e.preventDefault();
    const assunto = `Valéria, ${opcao.toLowerCase()}`;
    const corpo = [
      `Nome: ${nome}`,
      `WhatsApp: ${whatsapp}`,
      `E-mail: ${email}`,
      `Empresa: ${empresa}`,
      `Opção: ${opcao}`,
    ].join('\n');
    window.location.href =
      'mailto:eduardo@ssys.ia.br?subject=' +
      encodeURIComponent(assunto) +
      '&body=' +
      encodeURIComponent(corpo);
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
      <ul className="mt-8 space-y-3 text-lg opacity-90">
        <li>Acompanho as cotações com fornecedores, do pedido à resposta.</li>
        <li>Organizo as requisições de compra das obras.</li>
        <li>Sinalizo pedidos parados e itens que precisam de atenção.</li>
      </ul>
      <form onSubmit={enviar} className="mt-12 space-y-4">
        <p className="text-lg font-semibold">Preencha e escolha como quer conhecer</p>
        <input className={campo} placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
        <input className={campo} placeholder="Telefone WhatsApp" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} required />
        <input className={campo} type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className={campo} placeholder="Nome da empresa" value={empresa} onChange={(e) => setEmpresa(e.target.value)} required />
        <div className="flex flex-col gap-3 sm:flex-row">
          {['Conversa de 15 minutos', 'Demonstração por e-mail'].map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => setOpcao(o)}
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
        <button type="submit" className="w-full rounded-full bg-white px-6 py-4 font-semibold text-black">
          Enviar
        </button>
      </form>
    </main>
  );
}
