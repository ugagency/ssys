'use client';

import { useState, type FormEvent } from 'react';

const DESTINO = 'eduardo@ssys.ia.br';
const ENDPOINT = `https://formsubmit.co/ajax/${DESTINO}`;
const WHATSAPP =
  'https://wa.me/5531992650324?text=' +
  encodeURIComponent('Oi, quero conhecer o Pátio, gestão de loja de veículos da SSYS.');

type Estado = 'parado' | 'enviando' | 'enviado' | 'erro';

const PASSOS = [
  {
    titulo: 'O carro entra pela foto',
    texto:
      'O consultor manda no WhatsApp a foto do documento do veículo, a foto da placa, ou só fala a placa em áudio. O Pátio lê os dados e cadastra o carro no estoque.',
  },
  {
    titulo: 'O anúncio sai pronto',
    texto:
      'Com o carro cadastrado, o Pátio consulta a tabela FIPE e devolve o texto do anúncio formatado, com a diferença para a tabela, pronto para colar nos grupos.',
  },
  {
    titulo: 'A venda vira documento',
    texto:
      'Fechou a venda, o Pátio pede os dados do comprador e gera os documentos em PDF, prontos para assinar. Ninguém digita o mesmo CPF várias vezes.',
  },
];

const DOCUMENTOS = [
  'Contrato de compra e venda',
  'Declaração do vendedor',
  'Prestação de contas',
  'Procuração',
  'Comunicação de venda',
  'Termos de gravame, quando a venda é financiada',
];

const PERGUNTAS = [
  {
    p: 'Preciso trocar o sistema que a loja já usa?',
    r: 'Não. O Pátio funciona no WhatsApp que o time já usa o dia inteiro, e tem um painel web para o estoque. Campos, regras e a marca são ajustados à sua loja.',
  },
  {
    p: 'Os documentos servem para a minha loja?',
    r: 'Os modelos são adaptados aos documentos que a sua loja já usa e passam pela revisão do seu advogado antes de valer em venda real. Na apresentação, usamos modelos genéricos de uma loja fictícia.',
  },
  {
    p: 'O Pátio registra no RENAVE?',
    r: 'Não. O registro de entrada e saída no RENAVE continua sendo feito pela loja, no canal oficial. O Pátio cuida do cadastro, do anúncio e dos documentos da venda.',
  },
  {
    p: 'De quem são os dados?',
    r: 'Da loja. A base de veículos e de vendas é sua, com acesso integral.',
  },
  {
    p: 'Em que estágio o produto está?',
    r: 'A base do produto está pronta e a apresentação roda com dados fictícios. Estamos abrindo para as primeiras lojas, com implantação acompanhada de perto pela nossa equipe.',
  },
];

export default function PatioPage() {
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [opcao, setOpcao] = useState('Conversa de 15 minutos');
  const [armadilha, setArmadilha] = useState('');
  const [estado, setEstado] = useState<Estado>('parado');

  const assunto = `Pátio, ${opcao.toLowerCase()}`;

  // Alternativa caso o envio direto falhe: abre o e-mail do visitante ja preenchido.
  function linkEmail() {
    const corpo = [
      `Nome: ${nome}`,
      `WhatsApp: ${whatsapp}`,
      `E-mail: ${email}`,
      `Loja: ${empresa}`,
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
          Loja: empresa,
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
  const balao = 'max-w-[85%] rounded-2xl px-4 py-3 text-[15px] leading-snug';

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-20">
      <p className="text-sm uppercase tracking-widest opacity-70">SSYS Tecnologia</p>
      <h1 className="mt-4 font-heading text-5xl font-bold leading-tight">
        Sua loja de veículos, tocada pelo WhatsApp.
      </h1>
      <p className="mt-6 text-xl leading-relaxed opacity-90">
        O Pátio é o sistema da SSYS para agências de veículos, lojas de repasse e de
        usados. O carro entra no estoque pela foto do documento, o anúncio sai pronto e,
        na venda, os documentos saem em PDF. Sem digitar o mesmo dado várias vezes.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a
          href="#conhecer"
          className="inline-flex flex-1 items-center justify-center rounded-full bg-white px-6 py-4 font-semibold text-black"
        >
          Quero ver funcionando
        </a>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center rounded-full border border-white/40 px-6 py-4 font-semibold transition hover:border-white"
        >
          Chamar no WhatsApp
        </a>
      </div>

      <section className="mt-20">
        <h2 className="font-heading text-3xl font-bold">Onde o tempo da loja vai embora</h2>
        <p className="mt-4 text-lg leading-relaxed opacity-90">
          Todo carro que entra ou sai gera o mesmo trabalho: receber foto no WhatsApp,
          copiar placa, chassi e nome para o cadastro, escrever o anúncio e depois
          digitar tudo de novo em cada documento da venda. É trabalho repetitivo, e é
          nele que aparece o CPF trocado e o contrato refeito.
        </p>
      </section>

      <section className="mt-20">
        <h2 className="font-heading text-3xl font-bold">Como funciona</h2>
        <ol className="mt-8 space-y-6">
          {PASSOS.map((passo, i) => (
            <li key={passo.titulo} className="rounded-2xl border border-white/15 p-6">
              <p className="text-sm font-semibold uppercase tracking-widest text-teal">
                Passo {i + 1}
              </p>
              <h3 className="mt-2 text-xl font-semibold">{passo.titulo}</h3>
              <p className="mt-2 text-lg leading-relaxed opacity-90">{passo.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-20">
        <h2 className="font-heading text-3xl font-bold">Uma conversa de exemplo</h2>
        <div
          className="mt-8 rounded-2xl border border-white/15 bg-darker p-5"
          aria-label="Exemplo de conversa com o Pátio no WhatsApp"
        >
          <div className="space-y-3">
            <div className="flex justify-end">
              <p className={`${balao} bg-teal-dark`}>[foto do documento do veículo] entrou esse agora</p>
            </div>
            <div className="flex justify-start">
              <p className={`${balao} bg-white/10`}>
                Achei: sedã 2.0 automático, 2021/2022, prata, placa AAA0A00. Tabela FIPE
                hoje: R$ 100.000. Qual foi o valor de compra e a quilometragem?
              </p>
            </div>
            <div className="flex justify-end">
              <p className={`${balao} bg-teal-dark`}>88 mil, 61 mil km</p>
            </div>
            <div className="flex justify-start">
              <p className={`${balao} bg-white/10`}>
                Cadastrado no estoque. Segue o anúncio pronto para colar nos grupos.
              </p>
            </div>
            <div className="flex justify-end">
              <p className={`${balao} bg-teal-dark`}>venda AAA0A00</p>
            </div>
            <div className="flex justify-start">
              <p className={`${balao} bg-white/10`}>
                Me manda a foto do documento do comprador e a forma de pagamento. Depois
                eu gero os documentos em PDF para assinar.
              </p>
            </div>
          </div>
        </div>
        <p className="mt-3 text-sm opacity-70">
          Exemplo ilustrativo, com veículo, placa e valores fictícios.
        </p>
      </section>

      <section className="mt-20">
        <h2 className="font-heading text-3xl font-bold">Os documentos da venda</h2>
        <p className="mt-4 text-lg leading-relaxed opacity-90">
          A cada venda, o Pátio preenche e entrega em PDF:
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {DOCUMENTOS.map((doc) => (
            <li key={doc} className="rounded-xl border border-white/15 px-4 py-3 text-lg">
              {doc}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-lg leading-relaxed opacity-90">
          O estoque também fica em um painel web, com as fotos de cada carro e o anúncio
          pronto para compartilhar.
        </p>
      </section>

      <section className="mt-20">
        <h2 className="font-heading text-3xl font-bold">Perguntas diretas</h2>
        <dl className="mt-8 space-y-6">
          {PERGUNTAS.map((item) => (
            <div key={item.p} className="border-t border-white/15 pt-6">
              <dt className="text-xl font-semibold">{item.p}</dt>
              <dd className="mt-2 text-lg leading-relaxed opacity-90">{item.r}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="conhecer" className="mt-20 scroll-mt-10">
        <h2 className="font-heading text-3xl font-bold">Veja o Pátio funcionando</h2>
        <p className="mt-4 text-lg leading-relaxed opacity-90">
          Em 15 minutos a gente mostra o fluxo inteiro, do documento do carro aos PDFs da
          venda, e você diz se serve para a sua loja.
        </p>

        {estado === 'enviado' ? (
          <div className="mt-8 rounded-2xl border border-white/25 p-8" role="status">
            <p className="text-2xl font-semibold">Recebido, {nome.split(' ')[0]}.</p>
            <p className="mt-3 text-lg opacity-90">
              Seus dados chegaram para a equipe da SSYS. Vamos falar com você pelo
              WhatsApp ou e-mail informado.
            </p>
          </div>
        ) : (
          <form onSubmit={enviar} className="mt-8 space-y-4">
            <input className={campo} placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
            <input className={campo} type="tel" placeholder="Telefone WhatsApp" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} required />
            <input className={campo} type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input className={campo} placeholder="Nome da loja" value={empresa} onChange={(e) => setEmpresa(e.target.value)} required />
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
              {['Conversa de 15 minutos', 'Apresentação por e-mail'].map((o) => (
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
      </section>

      <p className="mt-16 text-sm leading-relaxed opacity-60">
        O Pátio é um produto da SSYS Inovação em Gestão. Não é canal oficial de órgão de
        trânsito e não presta serviço de despachante.
      </p>
    </main>
  );
}
