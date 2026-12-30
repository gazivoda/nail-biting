// NEEDS NATIVE REVIEW (machine draft). Scope "marketing-pricing", locale pt-BR.
import type { messages as en } from '../../scopes/marketing-pricing';

export const messages: Record<keyof typeof en, string> = {
  'bc.pricing': 'Preços',

  'includes.heading': 'O que cada plano inclui',
  'faq.heading': 'Perguntas sobre os preços',

  'faq.1.q': 'Como funciona o teste grátis de {trialDays, plural, one {# dia} other {# dias}}?',
  'faq.1.a': 'Toda conta começa com um teste grátis de {trialDays, plural, one {# dia} other {# dias}} que inclui todos os recursos de detecção e acompanhamento, sem precisar de cartão de crédito. Quando o teste terminar, escolha o plano mensal ou o anual para continuar.',
  'faq.2.q': 'Qual é a diferença entre o plano Mensal e o Anual?',
  'faq.2.a': 'Os dois planos incluem os mesmos recursos: detecção enquanto você a mantiver ativa, sequência atual e melhor sequência, histórico completo com tags de gatilhos, e som, flash ou os dois. O plano Anual é cobrado uma única vez, por {pYearly} (cerca de {pMonthlyEq} por mês, uma economia de {pSave} em relação à cobrança mensal de {pMonthly}), e inclui suporte prioritário.',
  'faq.3.q': 'Como funcionam os pagamentos?',
  'faq.3.a': 'Os pagamentos são processados pelo Paddle, um merchant of record seguro. O Stop Biting nunca vê nem armazena os dados do seu cartão.',
  'faq.4.q': 'Posso cancelar quando quiser?',
  'faq.4.a': 'Sim. Cancele quando quiser nas configurações do app e você mantém o acesso até o fim do período pago. Veja a <link>política de reembolso</link> para mais detalhes.',

  // the free plan (flag free_tier); {freeMinutes} and {freeDays} are shared/plans.js
  'free.lede': '{trialDays, plural, one {# dia} other {# dias}} com tudo grátis, sem cartão. Depois, {freeMinutes} minutos por dia continuam grátis. Escolha um plano se quiser usar o dia todo.',
  'free.heading': 'Plano grátis: {freeMinutes} minutos por dia',
  'free.body': 'Depois do teste, você continua com {freeMinutes} minutos de detecção por dia, com sua sequência, todos os alertas e os últimos {freeDays} dias de histórico. Ele começa sozinho e não precisa de cartão. O histórico mais antigo fica no seu dispositivo e volta a aparecer com um plano pago.',
  'includes.headingPaid': 'O que todo plano pago inclui',
  'faq.1.aFree': 'Toda conta começa com um teste grátis de {trialDays, plural, one {# dia} other {# dias}} que inclui todos os recursos de detecção e acompanhamento, sem precisar de cartão de crédito. Quando o teste termina, você continua com {freeMinutes} minutos de detecção por dia de graça. Escolha um plano se quiser que ela funcione o dia todo.',
  'cta.heading': 'Experimente grátis por {trialDays, plural, one {# dia} other {# dias}}.',
  'cta.note': 'Sem cartão para começar. Quer saber mais antes? Leia <how>como a detecção funciona</how> ou <calc>calcule quanto roer as unhas custa para você</calc>.',
};
