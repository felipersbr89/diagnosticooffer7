// Data model + rule-based scoring for the Offer7 commercial diagnosis.

export const STEPS = [
  { n: 1, title: 'Situação atual da equipe' },
  { n: 2, title: 'Serviços extras' },
  { n: 3, title: 'Planos de assinatura' },
  { n: 4, title: 'Perfil comportamental da equipe' },
  { n: 5, title: 'Gestão e liderança' },
  { n: 6, title: 'Incentivos e remuneração' },
  { n: 7, title: 'Preparação dos treinamentos' },
  { n: 8, title: 'Priorização final' },
];

export const QUESTIONS = [
  { id: 'q1', step: 1, type: 'number', required: true, label: 'Atualmente, quantos barbeiros deveriam estar oferecendo serviços extras e assinaturas?' },
  { id: 'q2', step: 1, type: 'number2', required: true, label: 'Desses profissionais, quantos você considera que realmente realizam ofertas comerciais com frequência?', fields: [{ key: 'extras', label: 'Oferecem serviços extras' }, { key: 'assinaturas', label: 'Oferecem assinaturas' }] },
  { id: 'q3', step: 1, type: 'multiselect', required: true, max: 3, label: 'Como você classificaria atualmente o comportamento comercial da equipe?', options: ['A equipe espera o cliente perguntar', 'A equipe identifica oportunidades, mas não oferece', 'A equipe oferece apenas quando é lembrada', 'A equipe apresenta o serviço, mas não conclui a venda', 'A equipe tem dificuldade para falar de preço', 'A equipe tem dificuldade para lidar com objeções', 'A equipe acredita que vender é função da recepção', 'A equipe não acompanha seus próprios resultados', 'A equipe não demonstra interesse comercial', 'Existem alguns profissionais que vendem bem e outros que não vendem', 'A equipe realiza ofertas de forma consistente', 'Outro'], other: true,
    tags: { 'A equipe espera o cliente perguntar': ['comportamento'], 'A equipe identifica oportunidades, mas não oferece': ['comportamento', 'habilidade'], 'A equipe oferece apenas quando é lembrada': ['processo', 'acompanhamento'], 'A equipe apresenta o serviço, mas não conclui a venda': ['habilidade'], 'A equipe tem dificuldade para falar de preço': ['habilidade'], 'A equipe tem dificuldade para lidar com objeções': ['habilidade'], 'A equipe acredita que vender é função da recepção': ['cultura'], 'A equipe não acompanha seus próprios resultados': ['acompanhamento'], 'A equipe não demonstra interesse comercial': ['comportamento', 'cultura'], 'Existem alguns profissionais que vendem bem e outros que não vendem': ['liderança'] } },
  { id: 'q6', step: 1, type: 'text-long', label: 'Os profissionais que vendem melhor hoje: o que eles fazem de diferente dos demais?' },

  { id: 'q7', step: 2, type: 'multiselect', required: true, max: 5, label: 'Na sua percepção, por que a equipe vende poucos serviços extras?', options: ['Não identifica a necessidade do cliente', 'Percebe a necessidade, mas não oferece', 'Não conhece suficientemente os serviços', 'Não sabe explicar os benefícios', 'Não sabe como iniciar a conversa', 'Tem receio de incomodar o cliente', 'Tem receio de parecer interesseiro', 'Tem dificuldade para informar o preço', 'Acredita que o cliente não irá comprar', 'Não sabe responder objeções', 'Não sabe concluir a venda', 'Esquece de oferecer', 'Não existe um processo definido de oferta', 'Não existem metas individuais', 'Não existe acompanhamento frequente', 'Não existe incentivo financeiro ou reconhecimento', 'O profissional não percebe vantagem financeira suficiente', 'A liderança não cobra com frequência', 'Os serviços não estão bem apresentados para a equipe', 'Os serviços não estão bem apresentados para os clientes', 'Outro'], other: true,
    tags: { 'Não identifica a necessidade do cliente': ['habilidade'], 'Percebe a necessidade, mas não oferece': ['comportamento'], 'Não conhece suficientemente os serviços': ['conhecimento'], 'Não sabe explicar os benefícios': ['conhecimento', 'habilidade'], 'Não sabe como iniciar a conversa': ['habilidade'], 'Tem receio de incomodar o cliente': ['comportamento'], 'Tem receio de parecer interesseiro': ['comportamento'], 'Tem dificuldade para informar o preço': ['habilidade'], 'Acredita que o cliente não irá comprar': ['cultura'], 'Não sabe responder objeções': ['habilidade'], 'Não sabe concluir a venda': ['habilidade'], 'Esquece de oferecer': ['processo'], 'Não existe um processo definido de oferta': ['processo'], 'Não existem metas individuais': ['liderança'], 'Não existe acompanhamento frequente': ['acompanhamento'], 'Não existe incentivo financeiro ou reconhecimento': ['incentivo'], 'O profissional não percebe vantagem financeira suficiente': ['incentivo'], 'A liderança não cobra com frequência': ['liderança'], 'Os serviços não estão bem apresentados para a equipe': ['processo', 'conhecimento'], 'Os serviços não estão bem apresentados para os clientes': ['processo'] } },
  { id: 'q11', step: 2, type: 'text-long', label: 'Cite uma situação recente em que um barbeiro poderia ter oferecido um serviço extra, mas não ofereceu.' },
  { id: 'q13', step: 2, type: 'select', required: true, label: 'A equipe conhece os benefícios, indicações, preços e argumentos de venda de todos os serviços extras?', options: ['Sim, conhece bem', 'Conhece a maioria', 'Conhece apenas parte', 'Conhece pouco', 'Nunca avaliei isso de forma estruturada'],
    tags: { 'Conhece apenas parte': ['conhecimento'], 'Conhece pouco': ['conhecimento'], 'Nunca avaliei isso de forma estruturada': ['acompanhamento'] } },
  { id: 'q14', step: 2, type: 'select', required: true, label: 'Hoje existe um padrão ou roteiro para oferecer serviços extras?', options: ['Sim, existe e é utilizado', 'Existe, mas poucos utilizam', 'Existe de maneira informal', 'Não existe', 'Já foi ensinado, mas não é acompanhado'],
    tags: { 'Existe, mas poucos utilizam': ['processo', 'acompanhamento'], 'Existe de maneira informal': ['processo'], 'Não existe': ['processo'], 'Já foi ensinado, mas não é acompanhado': ['acompanhamento'] } },
  { id: 'q16', step: 2, type: 'select', required: true, label: 'Com qual frequência você conversa individualmente com os barbeiros sobre serviços extras?', options: ['Diariamente', 'Semanalmente', 'Quinzenalmente', 'Mensalmente', 'Somente quando o resultado está ruim', 'Raramente', 'Nunca'],
    tags: { 'Mensalmente': ['acompanhamento'], 'Somente quando o resultado está ruim': ['acompanhamento', 'liderança'], 'Raramente': ['acompanhamento', 'liderança'], 'Nunca': ['acompanhamento', 'liderança'] } },

  { id: 'q17', step: 3, type: 'multiselect', required: true, max: 5, label: 'Na sua percepção, por que a equipe apresenta poucos planos de assinatura?', options: ['Não sabe identificar o cliente ideal', 'Não sabe como iniciar a conversa', 'Não domina completamente os planos', 'Não sabe explicar os benefícios', 'Tem dificuldade para comparar o avulso com a assinatura', 'Tem dificuldade para informar o preço', 'Tem medo de o cliente achar caro', 'Tem medo de receber um não', 'Não sabe responder objeções', 'Não sabe pedir o fechamento', 'Acredita que vender assinatura é função da recepção', 'Acredita que vender assinatura é função do proprietário', 'Não percebe benefício financeiro na venda', 'Não percebe como a assinatura beneficia sua carreira', 'Não acredita no modelo de assinatura', 'Esquece de apresentar', 'Não existem metas individuais', 'Não existe acompanhamento', 'Não existe incentivo ou reconhecimento', 'A liderança não cobra com frequência', 'Outro'], other: true,
    tags: { 'Não sabe identificar o cliente ideal': ['habilidade', 'conhecimento'], 'Não sabe como iniciar a conversa': ['habilidade'], 'Não domina completamente os planos': ['conhecimento'], 'Não sabe explicar os benefícios': ['conhecimento', 'habilidade'], 'Tem dificuldade para comparar o avulso com a assinatura': ['habilidade'], 'Tem dificuldade para informar o preço': ['habilidade'], 'Tem medo de o cliente achar caro': ['comportamento'], 'Tem medo de receber um não': ['comportamento'], 'Não sabe responder objeções': ['habilidade'], 'Não sabe pedir o fechamento': ['habilidade'], 'Acredita que vender assinatura é função da recepção': ['cultura'], 'Acredita que vender assinatura é função do proprietário': ['cultura'], 'Não percebe benefício financeiro na venda': ['incentivo'], 'Não percebe como a assinatura beneficia sua carreira': ['incentivo', 'cultura'], 'Não acredita no modelo de assinatura': ['cultura'], 'Esquece de apresentar': ['processo'], 'Não existem metas individuais': ['liderança'], 'Não existe acompanhamento': ['acompanhamento'], 'Não existe incentivo ou reconhecimento': ['incentivo'], 'A liderança não cobra com frequência': ['liderança'] } },
  { id: 'q22', step: 3, type: 'select', required: true, label: 'Em sua percepção, os barbeiros assumem responsabilidade pela venda de assinaturas?', options: ['Sim, totalmente', 'Alguns assumem', 'Assumem apenas quando são cobrados', 'Consideram uma responsabilidade da recepção', 'Consideram uma responsabilidade do dono', 'Não assumem essa responsabilidade'],
    tags: { 'Assumem apenas quando são cobrados': ['liderança'], 'Consideram uma responsabilidade da recepção': ['cultura'], 'Consideram uma responsabilidade do dono': ['cultura'], 'Não assumem essa responsabilidade': ['cultura', 'comportamento'] } },
  { id: 'q24', step: 3, type: 'select', required: true, label: 'Qual é a objeção que mais trava a equipe?', options: ['"Está caro"', '"Eu venho pouco"', '"Vou pensar"', '"Não quero compromisso"', '"Prefiro pagar quando vier"', '"Não sei se vou usar"', '"Já tenho muitos gastos mensais"', 'A equipe nem chega à etapa das objeções', 'Outra'], other: true },
  { id: 'q25', step: 3, type: 'select', required: true, label: 'Como a equipe normalmente reage quando o cliente apresenta uma objeção?', options: ['Desiste imediatamente', 'Concorda com o cliente', 'Muda de assunto', 'Tenta explicar, mas demonstra insegurança', 'Responde com segurança', 'Chama João ou a recepção', 'Não consigo avaliar'],
    tags: { 'Desiste imediatamente': ['habilidade'], 'Concorda com o cliente': ['habilidade'], 'Muda de assunto': ['habilidade', 'comportamento'], 'Tenta explicar, mas demonstra insegurança': ['habilidade', 'comportamento'], 'Chama João ou a recepção': ['cultura'] } },
  { id: 'q27', step: 3, type: 'text-long', label: 'Cite uma situação recente em que um cliente tinha perfil para assinatura, mas o plano não foi apresentado.' },

  { id: 'q29', step: 4, type: 'multiselect', required: true, max: 4, label: 'Como você descreveria o perfil predominante da equipe?', options: ['Técnica', 'Comunicativa', 'Retraída', 'Proativa', 'Reativa', 'Competitiva', 'Acomodada', 'Insegura', 'Engajada', 'Resistente a mudanças', 'Disciplinada', 'Dependente de cobrança', 'Focada apenas na execução técnica', 'Interessada em crescimento', 'Outro'], other: true,
    tags: { 'Retraída': ['comportamento'], 'Reativa': ['comportamento'], 'Acomodada': ['comportamento', 'cultura'], 'Insegura': ['comportamento', 'habilidade'], 'Resistente a mudanças': ['cultura'], 'Dependente de cobrança': ['liderança'], 'Focada apenas na execução técnica': ['cultura'] } },
  { id: 'q31', step: 4, type: 'multiselect', required: true, max: 4, label: 'Na sua percepção, o que mais limita a equipe atualmente?', options: ['Falta de conhecimento', 'Falta de confiança', 'Falta de atitude', 'Falta de disciplina', 'Falta de acompanhamento', 'Falta de cobrança', 'Falta de metas claras', 'Falta de incentivo', 'Falta de reconhecimento', 'Falta de ambição profissional', 'Medo de rejeição', 'Timidez', 'Cultura comercial ainda fraca', 'Falta de exemplos internos', 'Outro'], other: true,
    tags: { 'Falta de conhecimento': ['conhecimento'], 'Falta de confiança': ['comportamento'], 'Falta de atitude': ['comportamento'], 'Falta de disciplina': ['comportamento'], 'Falta de acompanhamento': ['acompanhamento'], 'Falta de cobrança': ['liderança'], 'Falta de metas claras': ['liderança', 'processo'], 'Falta de incentivo': ['incentivo'], 'Falta de reconhecimento': ['incentivo'], 'Falta de ambição profissional': ['cultura'], 'Medo de rejeição': ['comportamento'], 'Timidez': ['comportamento'], 'Cultura comercial ainda fraca': ['cultura'], 'Falta de exemplos internos': ['liderança', 'cultura'] } },
  { id: 'q32', step: 4, type: 'select', required: true, label: 'A equipe entende que vender também faz parte da função do barbeiro?', options: ['Sim, claramente', 'A maioria entende', 'Alguns entendem', 'A maioria ainda separa atendimento e venda', 'Não entende', 'Esse tema ainda não foi trabalhado diretamente'],
    tags: { 'A maioria ainda separa atendimento e venda': ['cultura'], 'Não entende': ['cultura', 'conhecimento'], 'Esse tema ainda não foi trabalhado diretamente': ['cultura', 'liderança'] } },
  { id: 'q33', step: 4, type: 'select', required: true, label: 'Existe algum profissional que influencia negativamente o comportamento comercial dos demais?', options: ['Sim', 'Não', 'Talvez', 'Não consigo avaliar'],
    tags: { 'Sim': ['cultura'], 'Talvez': ['cultura'] } },
  { id: 'q33b', step: 4, type: 'text-long', label: 'Como essa influência acontece?', dependsOn: { id: 'q33', values: ['Sim', 'Talvez'] } },
  { id: 'q35', step: 4, type: 'multiselect', required: true, label: 'Quando a equipe não bate uma meta, quais são as consequências práticas?', options: ['A meta é discutida em reunião', 'São realizadas conversas individuais', 'É criado um plano de ação', 'A liderança cobra mais', 'Existe algum reconhecimento ou consequência', 'Apenas informamos que a meta não foi atingida', 'Nada muda', 'Não existem metas individuais', 'Outro'], other: true,
    tags: { 'Apenas informamos que a meta não foi atingida': ['liderança'], 'Nada muda': ['liderança', 'acompanhamento'], 'Não existem metas individuais': ['liderança', 'processo'] } },

  { id: 'q36', step: 5, type: 'select', required: true, label: 'As metas comerciais estão claras para cada profissional?', options: ['Sim, cada profissional conhece sua meta', 'A equipe conhece apenas a meta geral', 'As metas foram apresentadas, mas não são acompanhadas', 'Alguns profissionais conhecem', 'Não existem metas individuais claras'],
    tags: { 'A equipe conhece apenas a meta geral': ['processo', 'liderança'], 'As metas foram apresentadas, mas não são acompanhadas': ['acompanhamento'], 'Não existem metas individuais claras': ['processo', 'liderança'] } },
  { id: 'q39', step: 5, type: 'multiselect', required: true, label: 'Quais ações de acompanhamento são realizadas hoje?', options: ['Reunião geral', 'Reunião individual', 'Ranking', 'Gestão à vista', 'Feedback', 'Treinamento', 'Simulação de atendimento', 'Acompanhamento na cadeira', 'Divulgação de resultados', 'Premiação', 'Nenhuma ação estruturada', 'Outro'], other: true,
    tags: { 'Nenhuma ação estruturada': ['acompanhamento', 'processo'] } },
  { id: 'q40', step: 5, type: 'multiselect', required: true, max: 4, label: 'Em quais pontos você acredita que sua liderança pode melhorar para ativar a venda na equipe?', options: ['Cobrar com mais frequência', 'Definir metas individuais', 'Acompanhar os números', 'Dar feedback individual', 'Reconhecer quem performa', 'Criar consequências para baixa execução', 'Realizar mais treinamentos', 'Participar mais da rotina', 'Demonstrar abordagens na prática', 'Criar campanhas comerciais', 'Fortalecer a cultura de vendas', 'Deixar mais claro o ganho financeiro', 'Outro'], other: true },
  { id: 'q42', step: 5, type: 'select', required: true, label: 'Você acredita que a equipe percebe a venda como uma oportunidade de ajudar o cliente ou como uma tentativa de retirar mais dinheiro dele?', options: ['Como uma oportunidade de ajudar', 'Parte da equipe entende dessa forma', 'A maioria vê como uma tentativa de vender mais', 'Nunca discutimos essa diferença', 'Não consigo avaliar'],
    tags: { 'A maioria vê como uma tentativa de vender mais': ['cultura'], 'Nunca discutimos essa diferença': ['cultura', 'liderança'] } },
  { id: 'q44', step: 5, type: 'text-long', label: 'Em quais momentos João acaba assumindo vendas que deveriam ter sido realizadas pelos barbeiros?' },
  { id: 'q45', step: 5, type: 'select', required: true, label: 'Você acredita que, ao assumir essas vendas, pode estar criando dependência na equipe?', options: ['Sim', 'Talvez', 'Não', 'Nunca havia pensado nisso'],
    tags: { 'Sim': ['liderança'], 'Talvez': ['liderança'] } },
  { id: 'q45b', step: 5, type: 'text-long', label: 'Explique sua percepção.' },

  { id: 'q46', step: 6, type: 'select', required: true, label: 'A equipe entende quanto pode ganhar a mais vendendo serviços extras?', options: ['Sim, claramente', 'Entende parcialmente', 'Alguns profissionais entendem', 'Não entende', 'Nunca demonstramos esse cálculo'],
    tags: { 'Não entende': ['incentivo'], 'Nunca demonstramos esse cálculo': ['incentivo', 'liderança'] } },
  { id: 'q48', step: 6, type: 'multiselect', required: true, label: 'Atualmente existe algum incentivo para venda de serviços extras ou assinaturas?', options: ['Comissão', 'Premiação', 'Campanha', 'Ranking', 'Reconhecimento', 'Meta coletiva', 'Meta individual', 'Não existe incentivo', 'Outro'], other: true,
    tags: { 'Não existe incentivo': ['incentivo'] } },
  { id: 'q50', step: 6, type: 'multiselect', max: 3, label: 'Na sua percepção, qual incentivo teria mais impacto na equipe?', options: ['Ganho financeiro direto', 'Premiação mensal', 'Ranking', 'Reconhecimento público', 'Benefícios', 'Competição entre profissionais', 'Meta coletiva', 'Meta individual', 'Desenvolvimento profissional', 'Crescimento dentro da empresa', 'Agenda mais cheia', 'Não acredito que incentivo seja o principal problema', 'Outro'], other: true },

  { id: 'q51', step: 7, type: 'multiselect', required: true, max: 5, label: 'O que Daniel precisa ensinar para que a equipe venda mais serviços extras?', options: ['Como identificar necessidades', 'Como iniciar a conversa', 'Como fazer perguntas', 'Como recomendar o serviço', 'Como explicar benefícios', 'Como apresentar o preço', 'Como não parecer insistente', 'Como lidar com objeções', 'Como pedir o fechamento', 'Como utilizar exemplos reais', 'Como aumentar o ticket médio', 'Como transformar conhecimento técnico em argumento', 'Outro'], other: true },
  { id: 'q54', step: 7, type: 'multiselect', required: true, max: 5, label: 'O que Cauã precisa ensinar para que a equipe venda mais assinaturas?', options: ['Como identificar o cliente ideal', 'Como iniciar o assunto', 'Como apresentar o plano', 'Como comparar assinatura e avulso', 'Como explicar benefícios', 'Como falar de preço', 'Como responder objeções', 'Como pedir o fechamento', 'Como apresentar o plano durante o atendimento', 'Como acompanhar clientes que não decidiram', 'Como entender o impacto da assinatura na carreira', 'Como assumir responsabilidade pela venda', 'Outro'], other: true },
  { id: 'q55', step: 7, type: 'text-short', label: 'Qual objeção Cauã deve trabalhar com mais profundidade?' },
  { id: 'q59', step: 7, type: 'text-long', required: true, label: 'O que precisa mudar no comportamento da equipe logo após o treinamento?' },
  { id: 'q60', step: 7, type: 'multiselect', required: true, label: 'Qual resultado você gostaria de observar nos primeiros 30 dias após o treinamento?', options: ['Mais ofertas de serviços extras', 'Aumento no faturamento de extras', 'Mais apresentações de planos', 'Aumento nas vendas de assinaturas', 'Mais confiança da equipe', 'Maior participação dos barbeiros', 'Melhor resposta às objeções', 'Maior acompanhamento das metas', 'Mudança de atitude', 'Menor dependência de João e da recepção', 'Outro'], other: true },

  { id: 'q61', step: 8, type: 'rank', required: true, label: 'Ordene os principais problemas da equipe do mais grave para o menos grave.', options: ['Falta de conhecimento', 'Falta de processo', 'Falta de treinamento', 'Falta de acompanhamento', 'Falta de metas', 'Falta de incentivo', 'Falta de confiança', 'Timidez', 'Medo de rejeição', 'Falta de atitude', 'Falta de responsabilidade comercial', 'Falta de liderança e cobrança'] },
  { id: 'q62', step: 8, type: 'text-long', required: true, label: 'Qual é, na sua opinião, a principal causa da baixa performance comercial?' },
  { id: 'q63', step: 8, type: 'text-long', required: true, label: 'O que João acredita que precisa fazer diferente a partir de agora?' },
  { id: 'q64', step: 8, type: 'scale', required: true, label: 'De 0 a 10, qual é o nível atual de maturidade comercial da equipe?' },
  { id: 'q65', step: 8, type: 'scale', required: true, label: 'De 0 a 10, quanto você acredita que a equipe pode evoluir com treinamento e acompanhamento?' },
];

const CATEGORY_LABELS = {
  conhecimento: 'Problema de conhecimento', habilidade: 'Problema de habilidade', comportamento: 'Problema de comportamento',
  processo: 'Problema de processo', liderança: 'Problema de liderança', acompanhamento: 'Problema de acompanhamento',
  incentivo: 'Problema de incentivo', cultura: 'Problema de cultura comercial',
};

function tally(answers) {
  const catScore = {}; const blockerCount = {};
  QUESTIONS.forEach(q => {
    const a = answers[q.id]; if (a == null) return;
    if (q.type === 'multiselect' || q.type === 'rank') {
      const list = Array.isArray(a) ? a : [];
      list.forEach((val, idx) => {
        const weight = q.type === 'rank' ? (list.length - idx) : 1;
        blockerCount[val] = (blockerCount[val] || 0) + weight;
        (q.tags && q.tags[val] || []).forEach(c => catScore[c] = (catScore[c] || 0) + weight);
      });
    } else if (q.type === 'select') {
      blockerCount[a] = (blockerCount[a] || 0) + 1;
      (q.tags && q.tags[a] || []).forEach(c => catScore[c] = (catScore[c] || 0) + 1);
    }
  });
  return { catScore, blockerCount };
}

export function formatAnswer(q, a) {
  if (a == null || a === '') return '—';
  if (q.type === 'number2') return `${a.extras ?? '—'} extras · ${a.assinaturas ?? '—'} assinaturas`;
  if (q.type === 'multiselect') return Array.isArray(a) && a.length ? a.join(', ') : '—';
  if (q.type === 'rank') return Array.isArray(a) ? a.map((l, i) => `${i + 1}º ${l}`).join('  ·  ') : '—';
  if (q.type === 'scale') return `${a}/10`;
  return String(a);
}

export function computeResult(answers) {
  const { catScore, blockerCount } = tally(answers);
  const categories = Object.entries(catScore).sort((a, b) => b[1] - a[1]);
  const topCategories = categories.slice(0, 3).map(([k]) => CATEGORY_LABELS[k]).filter(Boolean);
  const blockers = Object.entries(blockerCount)
    .filter(([k]) => k !== 'Outro' && k !== 'Outra' && !/^A equipe realiza ofertas de forma consistente$/.test(k))
    .sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k]) => k);

  const danielPri = [...(answers.q51 || [])];
  if ((answers.q7 || []).includes('Não sabe responder objeções')) danielPri.push('Reforçar como lidar com objeções de preço');
  if (answers.q13 === 'Conhece pouco' || answers.q13 === 'Conhece apenas parte') danielPri.push('Revisar benefícios e argumentos de cada serviço extra');
  if (answers.q11) danielPri.push('Simulação sugerida: ' + answers.q11);

  const cauaPri = [...(answers.q54 || [])];
  if (answers.q24) cauaPri.push('Trabalhar em profundidade a objeção: ' + answers.q24);
  if ((answers.q17 || []).includes('Não sabe pedir o fechamento')) cauaPri.push('Treinar técnicas de fechamento da assinatura');
  if (answers.q55) cauaPri.push('Objeção prioritária: ' + answers.q55);
  if (answers.q27) cauaPri.push('Simulação sugerida: ' + answers.q27);

  const joaoActions = [...(answers.q40 || [])];
  if (answers.q36 && answers.q36 !== 'Sim, cada profissional conhece sua meta') joaoActions.push('Definir e comunicar metas individuais claras');
  if ((answers.q39 || []).includes('Nenhuma ação estruturada')) joaoActions.push('Estruturar ao menos uma rotina de acompanhamento comercial');
  if (answers.q45 === 'Sim' || answers.q45 === 'Talvez') joaoActions.push('Reduzir a dependência da equipe assumindo menos vendas pessoalmente');
  if ((answers.q48 || []).includes('Não existe incentivo')) joaoActions.push('Estruturar incentivo financeiro ou reconhecimento para extras e assinaturas');

  return {
    topCategories: topCategories.length ? topCategories : ['Diagnóstico ainda inconclusivo — revise as respostas objetivas'],
    blockers,
    danielPri: [...new Set(danielPri)],
    cauaPri: [...new Set(cauaPri)],
    joaoActions: [...new Set(joaoActions)],
    maturity: Number(answers.q64 ?? 0),
    potential: Number(answers.q65 ?? 0),
    mainCause: answers.q62 || '',
    commitment: answers.q63 || '',
  };
}
