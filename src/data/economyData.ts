import { EconomicIndicator } from "../types/economy";

/**
 * Catálogo consolidado de indicadores econômicos oficiais do Brasil.
 * Atualizado automaticamente pelo pipeline oficial de dados econômicos.
 */
export const OFFICIAL_ECONOMIC_INDICATORS: EconomicIndicator[] = [
  {
    "id": "ipca",
    "name": "Índice Nacional de Preços ao Consumidor Amplo",
    "shortName": "IPCA",
    "value": 0.36,
    "formattedValue": "+0,36%",
    "unit": "% a.m.",
    "variation": 0.22,
    "variationPeriod": "vs. mês anterior (+0,14%)",
    "previousValue": 0.14,
    "formattedPreviousValue": "+0,14%",
    "referencePeriod": "novembro 2026",
    "source": "IBGE",
    "sourceAgency": "IBGE - Sistema Nacional de Índices de Preços ao Consumidor (SNIPC)",
    "sourceUrl": "https://www.ibge.gov.br/estatisticas/economicas/precos-e-custos/9256-indice-nacional-de-precos-ao-consumidor-amplo.html",
    "officialSeriesCode": "Tabela SIDRA 7060 / BCB 433",
    "updatedAt": "24/12/2026",
    "frequency": "Mensal",
    "category": "Inflação",
    "description": "Principal indicador da inflação oficial do Brasil. Mede o custo de vida de famílias com renda de 1 a 40 salários mínimos e baliza a meta de inflação fixada pelo Conselho Monetário Nacional (CMN).",
    "methodologySummary": "Pesquisa contínua realizada em 16 regiões metropolitanas e capitais brasileiras, cobrindo 377 subitens de consumo divididos em nove grupos.",
    "historicalData": [
      {
        "period": "02/2024",
        "value": 0.83,
        "formattedValue": "+0,83%"
      },
      {
        "period": "03/2024",
        "value": 0.16,
        "formattedValue": "+0,16%"
      },
      {
        "period": "04/2024",
        "value": 0.38,
        "formattedValue": "+0,38%"
      },
      {
        "period": "05/2024",
        "value": 0.46,
        "formattedValue": "+0,46%"
      },
      {
        "period": "06/2024",
        "value": 0.21,
        "formattedValue": "+0,21%"
      },
      {
        "period": "07/2024",
        "value": 0.38,
        "formattedValue": "+0,38%"
      },
      {
        "period": "08/2024",
        "value": -0.02,
        "formattedValue": "-0,02%"
      },
      {
        "period": "09/2024",
        "value": 0.44,
        "formattedValue": "+0,44%"
      }
    ]
  },
  {
    "id": "inpc",
    "name": "Índice Nacional de Preços ao Consumidor",
    "shortName": "INPC",
    "value": 0.41,
    "formattedValue": "+0,41%",
    "unit": "% a.m.",
    "variation": 0.19,
    "variationPeriod": "vs. mês anterior (+0,22%)",
    "previousValue": 0.22,
    "formattedPreviousValue": "+0,22%",
    "referencePeriod": "Posição 01/11/2026",
    "source": "IBGE",
    "sourceAgency": "IBGE - Coordenação de Índices de Preços",
    "sourceUrl": "https://www.ibge.gov.br/estatisticas/economicas/precos-e-custos/9258-indice-nacional-de-precos-ao-consumidor.html",
    "officialSeriesCode": "Tabela SIDRA 7062 / BCB 188",
    "updatedAt": "24/12/2026",
    "frequency": "Mensal",
    "category": "Inflação",
    "description": "Calcula a variação do custo de vida para famílias com rendimento entre 1 e 5 salários mínimos. É o parâmetro legal de reajuste do salário mínimo e benefícios do INSS.",
    "methodologySummary": "Coletado nas mesmas regiões do IPCA, porém com peso maior para itens de necessidade básica como alimentação e transportes urbanos.",
    "historicalData": [
      {
        "period": "03/2024",
        "value": 0.19,
        "formattedValue": "+0,19%"
      },
      {
        "period": "04/2024",
        "value": 0.37,
        "formattedValue": "+0,37%"
      },
      {
        "period": "05/2024",
        "value": 0.46,
        "formattedValue": "+0,46%"
      },
      {
        "period": "06/2024",
        "value": 0.25,
        "formattedValue": "+0,25%"
      },
      {
        "period": "07/2024",
        "value": 0.26,
        "formattedValue": "+0,26%"
      },
      {
        "period": "08/2024",
        "value": -0.14,
        "formattedValue": "-0,14%"
      },
      {
        "period": "09/2024",
        "value": 0.48,
        "formattedValue": "+0,48%"
      }
    ]
  },
  {
    "id": "ipca-15",
    "name": "Índice Nacional de Preços ao Consumidor Amplo - 15",
    "shortName": "IPCA-15",
    "value": 0.67,
    "formattedValue": "+0,67%",
    "unit": "% a.m.",
    "variation": 0.45,
    "variationPeriod": "vs. mês anterior (+0,22%)",
    "previousValue": 0.22,
    "formattedPreviousValue": "+0,22%",
    "referencePeriod": "Posição 01/12/2026",
    "source": "IBGE",
    "sourceAgency": "IBGE - Sistema Nacional de Índices de Preços ao Consumidor",
    "sourceUrl": "https://www.ibge.gov.br/estatisticas/economicas/precos-e-custos/9260-indice-nacional-de-precos-ao-consumidor-amplo-15.html",
    "officialSeriesCode": "Tabela SIDRA 7061 / BCB 7478",
    "updatedAt": "24/12/2026",
    "frequency": "Mensal",
    "category": "Inflação",
    "description": "Considerado a 'prévia oficial da inflação'. Utiliza os mesmos critérios metodológicos do IPCA, com coleta do dia 16 do mês anterior ao dia 15 do mês corrente.",
    "methodologySummary": "Permite antecipar as pressões inflacionárias do mês fechado com alta confiabilidade estatística.",
    "historicalData": [
      {
        "period": "04/2024",
        "value": 0.21,
        "formattedValue": "+0,21%"
      },
      {
        "period": "05/2024",
        "value": 0.44,
        "formattedValue": "+0,44%"
      },
      {
        "period": "06/2024",
        "value": 0.39,
        "formattedValue": "+0,39%"
      },
      {
        "period": "07/2024",
        "value": 0.3,
        "formattedValue": "+0,30%"
      },
      {
        "period": "08/2024",
        "value": 0.19,
        "formattedValue": "+0,19%"
      },
      {
        "period": "09/2024",
        "value": 0.13,
        "formattedValue": "+0,13%"
      },
      {
        "period": "10/2024",
        "value": 0.54,
        "formattedValue": "+0,54%"
      }
    ]
  },
  {
    "id": "pib",
    "name": "Produto Interno Bruto (Contas Nacionais Trimestrais)",
    "shortName": "PIB",
    "value": -0.4,
    "formattedValue": "-0,40%",
    "unit": "% trimestral",
    "variation": -0.7,
    "variationPeriod": "vs. tri anterior (+0,30%)",
    "previousValue": 0.3,
    "formattedPreviousValue": "+0,30%",
    "referencePeriod": "3º trimestre 2026",
    "source": "IBGE",
    "sourceAgency": "IBGE - Sistema de Contas Nacionais Trimestrais (SCNT)",
    "sourceUrl": "https://www.ibge.gov.br/estatisticas/economicas/contas-nacionais/9300-contas-nacionais-trimestrais.html",
    "officialSeriesCode": "Tabela SIDRA 5932 / SCNT",
    "updatedAt": "24/12/2026",
    "frequency": "Trimestral",
    "category": "Atividade Econômica",
    "description": "Soma de todos os bens e serviços finais produzidos no Brasil. Indica a taxa real de crescimento ou retração da economia nacional com ajuste sazonal.",
    "methodologySummary": "Apurado pela ótica da produção e da despesa.",
    "historicalData": [
      {
        "period": "3T22",
        "value": 0.6,
        "formattedValue": "+0,6%"
      },
      {
        "period": "4T22",
        "value": -0.1,
        "formattedValue": "-0,1%"
      },
      {
        "period": "1T23",
        "value": 1.4,
        "formattedValue": "+1,4%"
      },
      {
        "period": "2T23",
        "value": 1,
        "formattedValue": "+1,0%"
      },
      {
        "period": "3T23",
        "value": 0.1,
        "formattedValue": "+0,1%"
      },
      {
        "period": "4T23",
        "value": 0.1,
        "formattedValue": "+0,1%"
      },
      {
        "period": "1T24",
        "value": 1,
        "formattedValue": "+1,0%"
      },
      {
        "period": "2T24",
        "value": 1.4,
        "formattedValue": "+1,4%"
      }
    ]
  },
  {
    "id": "desemprego",
    "name": "Taxa de Desocupação (PNAD Contínua)",
    "shortName": "Desemprego",
    "value": 5.2,
    "formattedValue": "5,2%",
    "unit": "% da força de trabalho",
    "variation": -0.2,
    "variationPeriod": "vs. período anterior (5,4%)",
    "previousValue": 5.4,
    "formattedPreviousValue": "5,4%",
    "referencePeriod": "3º trimestre 2026",
    "source": "IBGE",
    "sourceAgency": "IBGE - Pesquisa Nacional por Amostra de Domicílios Contínua",
    "sourceUrl": "https://www.ibge.gov.br/estatisticas/sociais/trabalho/9173-pesquisa-nacional-por-amostra-de-domicilios-continua-trimestral.html",
    "officialSeriesCode": "Tabela SIDRA 4099 / PNADC",
    "updatedAt": "24/12/2026",
    "frequency": "Mensal",
    "category": "Mercado de Trabalho",
    "description": "Mede o percentual de pessoas em idade de trabalhar que estão desocupadas e tomaram providências ativas para conseguir trabalho.",
    "methodologySummary": "Amostra probabilística de mais de 200 mil domicílios em cerca de 3.500 municípios de todas as UFs.",
    "historicalData": [
      {
        "period": "Jan-Mar/24",
        "value": 7.9,
        "formattedValue": "7,9%"
      },
      {
        "period": "Fev-Abr/24",
        "value": 7.5,
        "formattedValue": "7,5%"
      },
      {
        "period": "Mar-Mai/24",
        "value": 7.1,
        "formattedValue": "7,1%"
      },
      {
        "period": "Abr-Jun/24",
        "value": 6.9,
        "formattedValue": "6,9%"
      },
      {
        "period": "Mai-Jul/24",
        "value": 6.8,
        "formattedValue": "6,8%"
      },
      {
        "period": "Jun-Ago/24",
        "value": 6.6,
        "formattedValue": "6,6%"
      }
    ]
  },
  {
    "id": "selic",
    "name": "Taxa Selic Meta (Política Monetária Copom)",
    "shortName": "Taxa Selic",
    "value": 14,
    "formattedValue": "14,00% a.a.",
    "unit": "% ao ano",
    "variation": -0.25,
    "variationPeriod": "vs. decisão anterior (14,25%)",
    "previousValue": 14.25,
    "formattedPreviousValue": "14,25% a.a.",
    "referencePeriod": "Vigência a partir de 06/08/2026 (Copom)",
    "source": "Banco Central do Brasil",
    "sourceAgency": "Banco Central do Brasil - Comitê de Política Monetária (Copom)",
    "sourceUrl": "https://www.bcb.gov.br/controleinflacao/historicotaxasjuros",
    "officialSeriesCode": "Copom Histórico / SGS Série 432",
    "updatedAt": "24/12/2026",
    "frequency": "Reunião Copom",
    "category": "Juros & Câmbio",
    "description": "Taxa básica de juros da economia brasileira, fixada pelo Comitê de Política Monetária (Copom). Histórico oficial do Banco Central do Brasil com vigência a partir de 06/08/2026.",
    "methodologySummary": "Taxa apurada no Sistema Especial de Liquidação e Custódia (Selic) que remunera operações compromissadas de 1 dia com títulos públicos federais.",
    "historicalData": [
      {
        "period": "Jan/26",
        "value": 15,
        "formattedValue": "15,00%"
      },
      {
        "period": "Mar/26",
        "value": 14.75,
        "formattedValue": "14,75%"
      },
      {
        "period": "Abr/26",
        "value": 14.5,
        "formattedValue": "14,50%"
      },
      {
        "period": "Jun/26",
        "value": 14.25,
        "formattedValue": "14,25%"
      },
      {
        "period": "Ago/26",
        "value": 14,
        "formattedValue": "14,00%"
      }
    ]
  },
  {
    "id": "dolar",
    "name": "Taxa de Câmbio Comercial dos EUA (PTAX Fechamento)",
    "shortName": "Dólar Comercial",
    "value": 5.6779,
    "formattedValue": "R$ 5,68",
    "unit": "R$ / USD",
    "variation": 0.0211,
    "variationPeriod": "vs. cotação anterior (R$ 5,66)",
    "previousValue": 5.6568,
    "formattedPreviousValue": "R$ 5,66",
    "referencePeriod": "Fechamento PTAX 24/12/2026",
    "source": "Banco Central do Brasil",
    "sourceAgency": "Banco Central do Brasil - Departamento de Operações das Reservas Internacionais",
    "sourceUrl": "https://www.bcb.gov.br/estabilidadefinanceira/historicocotacoes",
    "officialSeriesCode": "SGS Série 1 / PTAX Venda",
    "updatedAt": "24/12/2026",
    "frequency": "Diária",
    "category": "Juros & Câmbio",
    "description": "Cotação oficial de venda do dólar norte-americano calculada pelo Banco Central do Brasil com base em quatro consultas diárias ao mercado interbancário.",
    "methodologySummary": "Média ponderada oficial calculada pelo Banco Central.",
    "historicalData": [
      {
        "period": "Mai/24",
        "value": 5.15,
        "formattedValue": "R$ 5,15"
      },
      {
        "period": "Jun/24",
        "value": 5.42,
        "formattedValue": "R$ 5,42"
      },
      {
        "period": "Jul/24",
        "value": 5.65,
        "formattedValue": "R$ 5,65"
      },
      {
        "period": "Ago/24",
        "value": 5.58,
        "formattedValue": "R$ 5,58"
      },
      {
        "period": "Set/24",
        "value": 5.44,
        "formattedValue": "R$ 5,44"
      },
      {
        "period": "Out/24",
        "value": 5.49,
        "formattedValue": "R$ 5,49"
      }
    ]
  },
  {
    "id": "producao-industrial",
    "name": "Produção Física Industrial (PIM-PF)",
    "shortName": "Produção Industrial",
    "value": -0.2,
    "formattedValue": "-0,20%",
    "unit": "% a.m.",
    "variation": 0.7,
    "variationPeriod": "vs. mês anterior (-0,90%)",
    "previousValue": -0.9,
    "formattedPreviousValue": "-0,90%",
    "referencePeriod": "outubro 2026",
    "source": "IBGE",
    "sourceAgency": "IBGE - Coordenação de Indústria",
    "sourceUrl": "https://www.ibge.gov.br/estatisticas/economicas/industria/9294-pesquisa-industrial-mensal-producao-fisica-brasil.html",
    "officialSeriesCode": "Tabela SIDRA 8888 / PIM-PF",
    "updatedAt": "24/12/2026",
    "frequency": "Mensal",
    "category": "Atividade Econômica",
    "description": "Pesquisa que avalia a produção física nos setores de indústrias extrativas e de transformação.",
    "methodologySummary": "Apurada a partir de amostra de estabelecimentos industriais com ajuste sazonal.",
    "historicalData": [
      {
        "period": "Fev/24",
        "value": 0.1,
        "formattedValue": "+0,1%"
      },
      {
        "period": "Mar/24",
        "value": 0.4,
        "formattedValue": "+0,4%"
      },
      {
        "period": "Abr/24",
        "value": -0.5,
        "formattedValue": "-0,5%"
      },
      {
        "period": "Mai/24",
        "value": -1.8,
        "formattedValue": "-1,8%"
      },
      {
        "period": "Jun/24",
        "value": 4.3,
        "formattedValue": "+4,3%"
      },
      {
        "period": "Jul/24",
        "value": -1.4,
        "formattedValue": "-1,4%"
      },
      {
        "period": "Ago/24",
        "value": 0.1,
        "formattedValue": "+0,1%"
      }
    ]
  },
  {
    "id": "comercio",
    "name": "Pesquisa Mensal de Comércio (PMC - Varejo)",
    "shortName": "Comércio Varejista",
    "value": 0.1,
    "formattedValue": "+0,10%",
    "unit": "% a.m.",
    "variation": 0,
    "variationPeriod": "vs. mês anterior (+0,10%)",
    "previousValue": 0.1,
    "formattedPreviousValue": "+0,10%",
    "referencePeriod": "outubro 2026",
    "source": "IBGE",
    "sourceAgency": "IBGE - Coordenação de Serviços e Comércio",
    "sourceUrl": "https://www.ibge.gov.br/estatisticas/economicas/comercio/9227-pesquisa-mensal-de-comercio.html",
    "officialSeriesCode": "Tabela SIDRA 3416 / PMC",
    "updatedAt": "24/12/2026",
    "frequency": "Mensal",
    "category": "Atividade Econômica",
    "description": "Mede o comportamento do volume de vendas no comércio varejista (restrito e ampliado) nacional.",
    "methodologySummary": "Amostra probabilística de empresas comerciais com ajuste sazonal.",
    "historicalData": [
      {
        "period": "Jan/24",
        "value": 2.5,
        "formattedValue": "+2,5%"
      },
      {
        "period": "Fev/24",
        "value": 1,
        "formattedValue": "+1,0%"
      },
      {
        "period": "Mar/24",
        "value": 0.1,
        "formattedValue": "+0,1%"
      },
      {
        "period": "Abr/24",
        "value": 0.9,
        "formattedValue": "+0,9%"
      },
      {
        "period": "Mai/24",
        "value": 0.8,
        "formattedValue": "+0,8%"
      },
      {
        "period": "Jun/24",
        "value": 0.2,
        "formattedValue": "+0,2%"
      },
      {
        "period": "Jul/24",
        "value": 0.6,
        "formattedValue": "+0,6%"
      }
    ]
  },
  {
    "id": "servicos",
    "name": "Pesquisa Mensal de Serviços (PMS - Volume)",
    "shortName": "Volume de Serviços",
    "value": -0.3,
    "formattedValue": "-0,30%",
    "unit": "% a.m.",
    "variation": -0.2,
    "variationPeriod": "vs. mês anterior (-0,10%)",
    "previousValue": -0.1,
    "formattedPreviousValue": "-0,10%",
    "referencePeriod": "outubro 2026",
    "source": "IBGE",
    "sourceAgency": "IBGE - Coordenação de Serviços e Comércio",
    "sourceUrl": "https://www.ibge.gov.br/estatisticas/economicas/servicos-e-turismo/9229-pesquisa-mensal-de-servicos.html",
    "officialSeriesCode": "Tabela SIDRA 5906 / PMS",
    "updatedAt": "24/12/2026",
    "frequency": "Mensal",
    "category": "Atividade Econômica",
    "description": "Acompanha a receita nominal e o volume de serviços prestados no país. O setor responde por cerca de 70% do PIB brasileiro.",
    "methodologySummary": "Cobre transportes, informação e comunicação, serviços profissionais e às famílias.",
    "historicalData": [
      {
        "period": "Jan/24",
        "value": 0.7,
        "formattedValue": "+0,7%"
      },
      {
        "period": "Fev/24",
        "value": -0.9,
        "formattedValue": "-0,9%"
      },
      {
        "period": "Mar/24",
        "value": 0.4,
        "formattedValue": "+0,4%"
      },
      {
        "period": "Abr/24",
        "value": 0.5,
        "formattedValue": "+0,5%"
      },
      {
        "period": "Mai/24",
        "value": 0.4,
        "formattedValue": "+0,4%"
      },
      {
        "period": "Jun/24",
        "value": 0.2,
        "formattedValue": "+0,2%"
      },
      {
        "period": "Jul/24",
        "value": 1.2,
        "formattedValue": "+1,2%"
      }
    ]
  },
  {
    "id": "ibovespa",
    "name": "Índice Bovespa (Principal indicador de ações da B3)",
    "shortName": "Ibovespa (IBOV)",
    "value": 166987,
    "formattedValue": "166.987 pts",
    "unit": "pontos",
    "variation": 0.63,
    "variationPeriod": "vs. pregão anterior (+0,63%)",
    "previousValue": 165945,
    "formattedPreviousValue": "165.945 pts",
    "referencePeriod": "23/12/2026 (Fechamento)",
    "source": "B3",
    "sourceAgency": "B3 - Brasil, Bolsa, Balcão",
    "sourceUrl": "https://b3.com.br/pt_br/market-data-e-indices/indices/indices-amplos/ibovespa-b3.htm",
    "quotationUrl": "https://b3.com.br/pt_br/market-data-e-indices/servicos-de-dados/market-data/cotacoes/",
    "officialSeriesCode": "IBOV (Código B3)",
    "updatedAt": "23/12/2026 18:17",
    "frequency": "Pregão Diário",
    "category": "Juros & Câmbio",
    "description": "Principal índice acionário da América Latina e termômetro do mercado de capitais brasileiro. Composto pelas ações e units das empresas de maior negociabilidade e representatividade na B3.",
    "methodologySummary": "Índice de retorno total ponderado pelo valor de mercado das ações em circulação (free float). Rebalanceado a cada quatro meses pela B3. Cotações públicas possuem defasagem regulatória mínima de 15 minutos durante o pregão.",
    "marketStatus": "fechado",
    "marketStatusText": "Mercado Aberto (Aguardando cotações de hoje · Último Fechamento: 23/12/2026)",
    "isDelayed": true,
    "delayNotice": "Cotações públicas com defasagem regulatória mínima de 15 minutos (B3). Fora do horário de negociação, exibe o último fechamento oficial verificado.",
    "quoteTimestamp": "23/12/2026 18:17",
    "historicalData": [
      {
        "period": "30/09/2026",
        "value": 186340,
        "formattedValue": "186.340 pts",
        "variation": -0.46
      },
      {
        "period": "01/10/2026",
        "value": 187198,
        "formattedValue": "187.198 pts",
        "variation": 0.46
      },
      {
        "period": "02/10/2026",
        "value": 192115,
        "formattedValue": "192.115 pts",
        "variation": 2.63
      },
      {
        "period": "05/10/2026",
        "value": 206912,
        "formattedValue": "206.912 pts",
        "variation": 7.7
      },
      {
        "period": "06/10/2026",
        "value": 205835,
        "formattedValue": "205.835 pts",
        "variation": -0.52
      },
      {
        "period": "07/10/2026",
        "value": 204302,
        "formattedValue": "204.302 pts",
        "variation": -0.74
      },
      {
        "period": "08/10/2026",
        "value": 206220,
        "formattedValue": "206.220 pts",
        "variation": 0.94
      },
      {
        "period": "09/10/2026",
        "value": 209067,
        "formattedValue": "209.067 pts",
        "variation": 1.38
      }
    ],
    "sessionDate": "23/12/2026",
    "isStale": true,
    "staleNotice": "Aviso de cotações em espera: O pregão de hoje está aberto, mas a B3 ainda não disponibilizou os primeiros dados consolidados. Exibindo fechamento de 23/12/2026."
  }
];
