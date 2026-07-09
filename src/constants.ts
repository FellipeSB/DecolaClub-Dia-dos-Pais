/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { InclusionItem, CollectionItem, SupportCardItem, FaqItem } from "./types";

export const INCLUSIONS_LIST: InclusionItem[] = [
  { id: "1", text: "Coleção \"O Legado\"" },
  { id: "2", text: "Coleção \"Meu Pai meu Herói\"" },
  { id: "3", text: "Coleção \"Pai é Benção\"" },
  { id: "4", text: "Catálogo individual de cada Coleção" },
  { id: "5", text: "Catálogo individual editável no Canva Free", isExclusive: true },
  { id: "6", text: "Posts prontos para postar", isExclusive: true },
  { id: "7", text: "Posts editáveis no Canva", isExclusive: true },
  { id: "8", text: "Ideias e dicas de montagem de cestas para o Dia dos Pais", isExclusive: true },
  { id: "9", text: "Acesso a Lista de Fornecedores", isExclusive: true },
  { id: "10", text: "Artes prontas para você personalizar" },
  { id: "11", text: "Materiais pensados para facilitar sua produção e aumentar suas vendas na data" }
];

export const COLLECTIONS_LIST: CollectionItem[] = [
  {
    id: "colecao-01",
    title: "Coleção Pai Benson",
    subtitle: "Estilo elegante e minimalista",
    placeholderPath: "/images/colecao-01.webp",
    iconName: "award"
  },
  {
    id: "colecao-02",
    title: "Coleção Dia dos Pais 2026",
    subtitle: "Artes modernas exclusivas",
    placeholderPath: "/images/colecao-02.webp",
    iconName: "gift"
  },
  {
    id: "colecao-03",
    title: "Coleção Paisão do Ano",
    subtitle: "Design afetuoso e acolhedor",
    placeholderPath: "/images/colecao-03.webp",
    iconName: "sparkles"
  },
  {
    id: "colecao-04",
    title: "Catálogos Individuais",
    subtitle: "Envie e feche vendas rápido",
    placeholderPath: "/images/colecao-04.webp",
    iconName: "image"
  },
  {
    id: "colecao-05",
    title: "Canva Free Templates",
    subtitle: "Divulgação pronta em minutos",
    placeholderPath: "/images/colecao-05.webp",
    iconName: "layout"
  },
  {
    id: "colecao-06",
    title: "Ideias de Cestas",
    subtitle: "Combinações lucrativas e fáceis",
    placeholderPath: "/images/colecao-06.webp",
    iconName: "package"
  },
  {
    id: "colecao-07",
    title: "Artes Prontas Sublimação",
    subtitle: "Alta resolution para estampar",
    placeholderPath: "/images/colecao-07.webp",
    iconName: "mug"
  },
  {
    id: "colecao-08",
    title: "Materiais de Sucesso",
    subtitle: "Acelere faturamento e agilidade",
    placeholderPath: "/images/colecao-08.webp",
    iconName: "heart"
  },
  {
    id: "colecao-09",
    title: "Coleção O Legado",
    subtitle: "Clássica e emocionante",
    placeholderPath: "/images/colecao-09.webp",
    iconName: "award"
  },
  {
    id: "colecao-10",
    title: "Coleção Meu Pai meu Herói",
    subtitle: "Estilo heroico e divertido",
    placeholderPath: "/images/colecao-10.webp",
    iconName: "sparkles"
  },
  {
    id: "colecao-11",
    title: "Coleção Pai é Benção",
    subtitle: "Design afetuoso e familiar",
    placeholderPath: "/images/colecao-11.webp",
    iconName: "gift"
  },
  {
    id: "colecao-12",
    title: "Catálogos Extra",
    subtitle: "Divulgação de alto impacto",
    placeholderPath: "/images/colecao-12.webp",
    iconName: "image"
  }
];

export const SUPPORT_CARDS_LIST: SupportCardItem[] = [
  {
    id: "sup-1",
    title: "Suporte",
    text: "Conte com suporte para tirar dúvidas sobre o acesso aos materiais.",
    iconType: "support"
  },
  {
    id: "sup-2",
    title: "Acesso imediato",
    text: "Após a confirmação do pagamento, você recebe acesso ao conteúdo.",
    iconType: "immediate"
  },
  {
    id: "sup-3",
    title: "Acesso vitalício",
    text: "Compre uma vez e tenha acesso à coleção para sempre.",
    iconType: "lifetime"
  }
];

export const FAQ_LIST: FaqItem[] = [
  {
    id: "faq-1",
    question: "O Decola Club dá acesso a outras coleções além do Dia dos Pais?",
    answer: "Não. Esta edição dá acesso exclusivamente aos materiais, artes e bônus da Edição Especial Dia dos Pais 2026."
  },
  {
    id: "faq-2",
    question: "Meu acesso é vitalício?",
    answer: "Sim. Após entrar no Decola Club, você terá acesso vitalício à coleção adquirida."
  },
  {
    id: "faq-3",
    question: "Quando recebo o acesso?",
    answer: "O acesso é liberado após a confirmação do pagamento. Você receberá as informações necessárias para acessar os materiais."
  },
  {
    id: "faq-4",
    question: "Preciso ter Canva Pro para usar os posts editáveis?",
    answer: "Não. Os posts editáveis foram preparados para você utilizar no Canva Free."
  },
  {
    id: "faq-5",
    question: "As artes podem ser usadas para sublimação?",
    answer: "Sim. O clube foi desenvolvido para facilitar a produção de itens para o Dia dos Pais, com artes pensadas para sublimação e personalização."
  },
  {
    id: "faq-6",
    question: "Consigo usar as artes para vender produtos personalizados?",
    answer: "Sim. Os materiais foram criados para ajudar sublimadores e empreendedores a produzirem e venderem seus produtos para o Dia dos Pais."
  },
  {
    id: "faq-7",
    question: "Posso acessar pelo celular?",
    answer: "Sim. Você poderá acessar os materiais pelo celular, tablet ou computador."
  }
];

// Placeholder links
export const CHECKOUT_LINK = "https://pay.kiwify.com.br/gamB3nc";
export const EXPERT_IMAGE_PLACEHOLDER = "/images/expert-cestas.webp";
