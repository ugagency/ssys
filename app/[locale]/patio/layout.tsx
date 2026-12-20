import type { ReactNode } from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pátio — gestão de loja de veículos pelo WhatsApp | SSYS',
  description:
    'O Pátio cadastra o carro pela foto do documento, monta o anúncio e gera os documentos da venda em PDF. Para agências de veículos, lojas de repasse e de usados.',
  openGraph: {
    title: 'Pátio — gestão de loja de veículos pelo WhatsApp',
    description:
      'Cadastro pela foto do documento, anúncio pronto e documentos da venda em PDF, sem digitar o mesmo dado várias vezes.',
    type: 'website',
  },
};

export default function PatioLayout({ children }: { children: ReactNode }) {
  return children;
}
