export interface ServicePillar {
  id: string
  number: string
  title: string
  shortTitle: string
  summary: string
  highlights: string[]
  standards: string[]
  groups: {
    heading: string
    items: string[]
  }[]
}

export interface SolarCase {
  id: string
  segment: 'Comercial' | 'Residencial'
  city: string
  title: string
  powerKwp: number
  powerLabel: string
  imageUrl: string
  featured?: boolean
}

export interface PartnerBrand {
  name: string
  category: 'Indústria' | 'Saúde & Infraestrutura' | 'Construção & Engenharia' | 'Comércio & Fornecedores'
  featured?: boolean
}

export const CBE_INFO = {
  brandShort: 'CBE',
  brandFull: 'Corrêa Barbosa Engenharia',
  signature: 'CBE | Corrêa Barbosa Engenharia',
  tagline: 'Soluções em Sistemas de Energia',
  foundedYear: 2014,
  founders: ['Eng. Douglas Barbosa', 'Eng. Ricardo Corrêa'],
  address: 'Rua Carmo Gifoni, 951 — Uberlândia, MG',
  region: 'Uberlândia e Triângulo Mineiro',
  phoneLandline: '(34) 3225-7667',
  phoneLandlineHref: 'tel:+553432257667',
  whatsappPrimary: '(34) 99210-0659',
  whatsappPrimaryHref: 'https://wa.me/5534992100659',
  whatsappSecondary: '(34) 99165-7769',
  whatsappSecondaryHref: 'https://wa.me/5534991657769',
  email: 'contato@cbe.eng.br',
  emailHref: 'mailto:contato@cbe.eng.br',
  linkedinHref: 'https://www.linkedin.com/company/corr%C3%AAa-barbosa-engenharia-s-s-ltda',
  website: 'www.cbe.eng.br',
  mission: 'Oferecer produtos e serviços com qualidade, pontualidade e valores competitivos.',
  vision:
    'Ser referência no mercado de Soluções em Engenharia Elétrica e Instalações de Geradores Fotovoltaicos, atendendo às expectativas dos clientes.',
  values:
    'Trabalhar com responsabilidade, comprometimento, inovação, segurança e respeito aos nossos profissionais, clientes e ao meio ambiente.',
} as const

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'projetos-e-laudos',
    number: '01',
    title: 'Projetos e Laudos',
    shortTitle: 'Projetos & Laudos',
    summary:
      'Projetos elétricos detalhados e exequíveis aliados a laudos técnicos rigorosos que garantem segurança normativa, previsibilidade de custos e conformidade em baixa e alta tensão.',
    highlights: [
      'Cabines de medição e subestações',
      'SPDA e sistemas de aterramento',
      'Prontuário das Instalações Elétricas (PIE) e RTI',
      'Auditorias NBR 5410, NBR 5419, NBR 14039 e NR-10',
    ],
    standards: ['NBR 5410', 'NBR 5419', 'NBR 14039', 'NR-10'],
    groups: [
      {
        heading: 'Projetos',
        items: [
          'Projeto de cabines de medição e subestações',
          'Projetos elétricos industrial, predial e residencial',
          'Projeto de sistemas alternativos de geração de energia',
          'Projetos luminotécnicos',
          'Estudos de seletividade',
          'Projetos de distribuição de energia e iluminação pública',
          'Projetos de aterramento e SPDA',
          'Sistemas especiais (SDAI, CFTV, Controle de Acesso e Segurança)',
        ],
      },
      {
        heading: 'Laudo e Vistoria das Instalações Elétricas',
        items: [
          'Elaboração do Prontuário das Instalações Elétricas (PIE)',
          'Relatório Técnico das Inspeções (RTI)',
          'Laudo técnico das instalações de Baixa Tensão (BT) e Alta Tensão (AT)',
          'Auditorias NBR 5410, NBR 5419 e NBR 14039',
          'Perícia técnica relacionada à NR-10',
          'Laudo do Sistema de Proteção contra Descargas Atmosféricas (SPDA)',
          'Laudo de aterramento e vistoria de instalações prediais',
        ],
      },
    ],
  },
  {
    id: 'consultorias-e-comissionamento',
    number: '02',
    title: 'Consultorias e Comissionamento',
    shortTitle: 'Consultoria & Comissionamento',
    summary:
      'Suporte técnico da concepção à operação para reduzir custos energéticos, validar execuções em campo e assegurar desempenho e continuidade operacional.',
    highlights: [
      'Gerenciamento energético e opção tarifária',
      'Qualidade de energia e correção de fator de potência',
      'Testes, ensaios em campo e relatórios técnicos',
      'Comissionamento para certificações de instalações',
    ],
    standards: ['PRODIST', 'ANEEL', 'NR-10'],
    groups: [
      {
        heading: 'Consultorias',
        items: [
          'Consultoria de gerenciamento energético',
          'Acompanhamento de contratos de fornecimento de energia',
          'Estudo de opção tarifária, demanda e consumo',
          'Diagnóstico e eficiência energética',
          'Monitoramento da qualidade de energia elétrica',
          'Correção do Fator de Potência',
          'Análise de viabilidade de geração de energias alternativas',
          'Estratégias de uso de grupos geradores',
        ],
      },
      {
        heading: 'Comissionamento das Instalações',
        items: [
          'Elaboração de procedimentos para instaladoras',
          'Verificação da fidelidade da execução perante o projeto',
          'Verificação do desempenho das instalações',
          'Testes e ensaios em campo',
          'Comissionamento para certificações das instalações',
          'Relatórios técnicos de acompanhamento',
        ],
      },
    ],
  },
  {
    id: 'instalacoes',
    number: '03',
    title: 'Instalações Elétricas',
    shortTitle: 'Instalações',
    summary:
      'Execução de obras elétricas industriais, prediais e fotovoltaicas com mão de obra própria, qualificada e comprometida com prazos e normas de segurança.',
    highlights: [
      'Montagem de QGBT, QDF e painéis de comando',
      'Cabines de medição, PMTs e subestações',
      'Bancos automáticos de capacitores e SPDA',
      'Instalação e manutenção de grupos geradores',
    ],
    standards: ['QGBT', 'SPDA', 'NR-10', 'NR-35'],
    groups: [
      {
        heading: 'Instalações Elétricas e Complementares',
        items: [
          'Montagem de infraestruturas de sistemas elétricos',
          'Montagem de quadros elétricos (QGBT, QDF, acionamento de motores e quadros especiais)',
          'Instalação de Cabines de Medição e Subestações (PMTs e Transformadores)',
          'Instalações industriais (centrais de britagem, concreto, gelo e processos)',
          'SPDA (Sistema de Proteção contra Descargas Atmosféricas)',
          'Correção do fator de potência e bancos automáticos de capacitores',
          'Contratos de performance para redução de energia reativa excedente',
          'Instalação e manutenção de grupos geradores (Stemac, Caterpillar, Heimer, Maquigeral, Pramac e Atlas GMG)',
          'Instalação de sistemas geradores fotovoltaicos comerciais e residenciais',
        ],
      },
    ],
  },
  {
    id: 'automacao',
    number: '04',
    title: 'Automação',
    shortTitle: 'Automação',
    summary:
      'Soluções de controle, instrumentação e telemetria que elevam a produtividade na indústria e trazem eficiência e confiabilidade para edificações.',
    highlights: [
      'Automação de processos industriais',
      'Projetos especiais de automação de máquinas',
      'Painéis de automação e comando',
      'Medição remota de energia, água e gás',
    ],
    standards: ['CLP', 'IHM', 'Telemetria'],
    groups: [
      {
        heading: 'Automação Industrial',
        items: [
          'Automação de processos industriais',
          'Projetos especiais de automação de máquinas',
          'Instalação e integração de painéis de automação e comando',
        ],
      },
      {
        heading: 'Automação Predial e Residencial',
        items: [
          'Controle inteligente de iluminação',
          'Medição remota de energia, água e gás',
          'Monitoramento de status e controle de equipamentos',
          'Lógicas de comando e telas supervisórias',
        ],
      },
    ],
  },
]

export const SOLAR_CASES: SolarCase[] = [
  {
    id: '07',
    segment: 'Comercial',
    city: 'Uberlândia/MG',
    title: 'Galpão Américo Multivisi',
    powerKwp: 65.52,
    powerLabel: '65,52 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/760582559/Galpao_Americo-62,52kWp.jpeg',
    featured: true,
  },
  {
    id: '18',
    segment: 'Comercial',
    city: 'Uberlândia/MG',
    title: 'Empreendimento Bairro Tubalina',
    powerKwp: 46.2,
    powerLabel: '46,20 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/1162911632/a.jpeg',
    featured: true,
  },
  {
    id: '14',
    segment: 'Residencial',
    city: 'Uberlândia/MG',
    title: 'Condomínio Vertical',
    powerKwp: 40.92,
    powerLabel: '40,92 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/1030422891/Condominio_Vertical_40,92kWp.jpg',
    featured: true,
  },
  {
    id: '13',
    segment: 'Comercial',
    city: 'Uberlândia/MG',
    title: 'Unidade Metalúrgica',
    powerKwp: 31.2,
    powerLabel: '31,20 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/1030420091/Comercial_31,2kW_Metalurgica.jpeg',
    featured: true,
  },
  {
    id: '05',
    segment: 'Comercial',
    city: 'Uberlândia/MG',
    title: 'Escritório Multivisi',
    powerKwp: 27.0,
    powerLabel: '27,00 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/760581429/Multivisi.png',
    featured: true,
  },
  {
    id: '16',
    segment: 'Residencial',
    city: 'Uberlândia/MG',
    title: 'Residência Condomínio Cyrela',
    powerKwp: 19.8,
    powerLabel: '19,80 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/1030424877/Residencial_Cyrela_19,8kWp.jpeg',
    featured: true,
  },
  {
    id: '15',
    segment: 'Comercial',
    city: 'Prata/MG',
    title: 'Clínica Médica',
    powerKwp: 17.16,
    powerLabel: '17,16 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/1030423613/Comercial_Cl%C3%ADnica_17,16kWp.jpeg',
  },
  {
    id: '04',
    segment: 'Residencial',
    city: 'Uberlândia/MG',
    title: 'Residência Bairro Aparecida',
    powerKwp: 15.6,
    powerLabel: '15,60 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/760580848/Aparecida.jpg',
  },
  {
    id: '10',
    segment: 'Comercial',
    city: 'Uberlândia/MG',
    title: 'Unidade Cidwan',
    powerKwp: 12.0,
    powerLabel: '12,00 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/784601070/Comercial_12kW_Cidwan.jpeg',
  },
  {
    id: '08',
    segment: 'Residencial',
    city: 'Uberlândia/MG',
    title: 'Residência Bairro Umuarama',
    powerKwp: 10.71,
    powerLabel: '10,71 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/760582761/Umuarama_10k71.jpeg',
  },
  {
    id: '06',
    segment: 'Comercial',
    city: 'Uberlândia/MG',
    title: 'Showroom Multivisi',
    powerKwp: 9.36,
    powerLabel: '9,36 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/760582176/Comercial_3,96kW_Showroom.jpeg',
  },
  {
    id: '12',
    segment: 'Comercial',
    city: 'Uberlândia/MG',
    title: 'Sede Escritório CBE',
    powerKwp: 9.1,
    powerLabel: '9,10 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/1030418203/Comercial_9,1kW_CBE.jpeg',
  },
  {
    id: '11',
    segment: 'Comercial',
    city: 'Uberlândia/MG',
    title: 'Galpão Tibery Multivisi',
    powerKwp: 6.24,
    powerLabel: '6,24 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/784603623/Galpao_Tivery-6,24kWp.jpeg',
  },
  {
    id: '17',
    segment: 'Residencial',
    city: 'Uberlândia/MG',
    title: 'Condomínio Reserva dos Ipês',
    powerKwp: 5.28,
    powerLabel: '5,28 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/1162911368/B.jpeg',
  },
  {
    id: '09',
    segment: 'Residencial',
    city: 'Uberlândia/MG',
    title: 'Condomínio Gávea (Unidade II)',
    powerKwp: 3.96,
    powerLabel: '3,96 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/760582885/Comercial_3,96kW_Gavea.jpeg',
  },
  {
    id: '03',
    segment: 'Residencial',
    city: 'Uberlândia/MG',
    title: 'Condomínio Gávea (Unidade I)',
    powerKwp: 3.24,
    powerLabel: '3,24 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/760579832/Gavea.png',
  },
  {
    id: '02',
    segment: 'Residencial',
    city: 'Uberlândia/MG',
    title: 'Residência Bairro Santa Mônica',
    powerKwp: 1.56,
    powerLabel: '1,56 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/760578956/Monica.png',
  },
  {
    id: '01',
    segment: 'Residencial',
    city: 'Uberlândia/MG',
    title: 'Residência Bairro Martins',
    powerKwp: 1.3,
    powerLabel: '1,30 kWp',
    imageUrl: 'https://www.cbe.eng.br/img/cases/760578347/Martins.png',
  },
]

export const TOTAL_SOLAR_KWP = '326,15'

export const PARTNER_BRANDS: PartnerBrand[] = [
  { name: 'BRF Foods', category: 'Indústria', featured: true },
  { name: 'Syngenta', category: 'Indústria', featured: true },
  { name: 'Petrobras', category: 'Indústria', featured: true },
  { name: 'Hospital Madrecor', category: 'Saúde & Infraestrutura', featured: true },
  { name: 'MGO Rodovias', category: 'Saúde & Infraestrutura', featured: true },
  { name: 'Sotreq', category: 'Indústria', featured: true },
  { name: 'Multivisi', category: 'Comércio & Fornecedores', featured: true },
  { name: 'Le Biscuit', category: 'Comércio & Fornecedores', featured: true },
  { name: 'Portal Engenharia', category: 'Construção & Engenharia', featured: true },
  { name: 'C&A Construtora', category: 'Construção & Engenharia', featured: true },
  { name: 'HLTS Incorporadora', category: 'Construção & Engenharia' },
  { name: 'Conel', category: 'Construção & Engenharia' },
  { name: 'Marca Registrada', category: 'Construção & Engenharia' },
  { name: 'Nova Condomínio', category: 'Construção & Engenharia' },
  { name: 'Suprema Adm', category: 'Construção & Engenharia' },
  { name: 'Tratto Condomínios', category: 'Construção & Engenharia' },
  { name: 'DW Materiais Elétricos', category: 'Comércio & Fornecedores' },
  { name: 'Eletricacidade', category: 'Comércio & Fornecedores' },
  { name: 'Eletromac', category: 'Comércio & Fornecedores' },
  { name: 'Loja Elétrica', category: 'Comércio & Fornecedores' },
  { name: 'H&G Ferramentas', category: 'Comércio & Fornecedores' },
  { name: 'Macrotec', category: 'Indústria' },
  { name: 'Patricia Bonaldi', category: 'Comércio & Fornecedores' },
  { name: 'Play Solutions', category: 'Comércio & Fornecedores' },
  { name: 'Protefer', category: 'Indústria' },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Diagnóstico e Levantamento',
    description:
      'Análise de demanda, perfil tarifário, medições em campo e levantamento das exigências normativas da planta ou edificação.',
  },
  {
    step: '02',
    title: 'Projeto Executivo e ART',
    description:
      'Memorial de cálculo, diagramas unifilares, seletividade e especificação completa de materiais com responsabilidade técnica.',
  },
  {
    step: '03',
    title: 'Execução com Equipe Própria',
    description:
      'Montagem de painéis, infraestrutura elétrica, subestações, SPDA ou sistemas fotovoltaicos com profissionais capacitados e EPI completo.',
  },
  {
    step: '04',
    title: 'Comissionamento e Entrega',
    description:
      'Ensaios finais, testes de performance, documentação as-built e garantia de operação segura e contínua.',
  },
] as const
