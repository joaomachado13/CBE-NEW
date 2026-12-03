# Documentação Completa do Site Atual — Corrêa Barbosa Engenharia (CBE)

- **Domínio atual:** `https://www.cbe.eng.br`
- **Data da extração:** 01/12/2026
- **Fonte dos dados brutos:** arquivos extraídos via Firecrawl em `.firecrawl/`
- **Objetivo:** Consolidar todas as informações institucionais, serviços, cases, parceiros, contatos e ativos visuais do site atual para servir de base na construção do novo site (`NEW-CBE`).

---

## 1. Arquitetura de Páginas Atual

| Página | URL Atual | Função | Observações |
| --- | --- | --- | --- |
| Home | `/` | Apresentação geral, slider, 4 frentes de serviço e parceiros | Slider repete `slider_logo.png` 4 vezes; imagens de 2 cards estão trocadas |
| Empresa | `/empresa` | História, fundadores, missão, visão e valores | Texto de abertura com erro de digitação (`Produtos Soluções`) |
| Produtos e Serviços | `/produtos-e-servicos` | Detalhamento dos 4 pilares de atuação | 1 item de Automação Industrial está cortado (`Instalação de painéis de`) |
| Cases | `/cases` | Portfólio de 18 instalações fotovoltaicas com fotos | Sem filtros por segmento ou potência |
| Parceiros | `/parceiros` | Formulário para captação de parceiros | Telefone com dígito invertido (`9210-0569`) |
| Contato | `/contato` | Formulário de contato, telefones e link para Trabalhe Conosco | Contém os telefones com 9º dígito atualizado |
| Trabalhe Conosco | `/trabalhe-conosco` | Formulário de envio de currículo | Formulário externo (Podio) quebrado com erro de domínio não habilitado |

---

## 2. Identidade Institucional

### Dados Gerais
- **Razão Social / Nome:** Corrêa Barbosa Engenharia (CBE)
- **Tagline / Título atual:** Soluções em Sistemas de Energia
- **Slogan nos banners:** "Uma nova empresa, com a experiência que você precisa."
- **Fundadores:** Engenheiros Eletricistas **Douglas Barbosa** e **Ricardo Corrêa**
- **Localização / Área de atuação:** Uberlândia/MG e região (com projetos também em cidades próximas, como Prata/MG)
- **LinkedIn oficial:** `https://www.linkedin.com/company/corr%C3%AAa-barbosa-engenharia-s-s-ltda`

### Texto Institucional (Home)
> **Alto padrão de Qualidade, Experiência e Comprometimento**
>
> A Corrêa Barbosa Engenharia – CBE – atua desde a elaboração de projetos elétricos prediais e industriais à execução de obras com mão de obra especializada e própria. Além de oferecer total suporte às indústrias com serviços de montagens elétricas e de automação.
>
> Da concepção da obra até os testes finais e sua operação, a CBE oferece atendimento diferenciado e personalizado a seus clientes, entregando as melhores soluções com preços justos e cumprimento de prazos.

### Texto Institucional (Página Empresa)
> A Corrêa Barbosa Engenharia – CBE – nasceu de uma parceria entre os engenheiros eletricistas Douglas Barbosa e Ricardo Corrêa, que decidiram unir suas experiências profissionais, adquiridas em empresas de destaque no cenário nacional, para oferecer produtos e soluções em sistemas de energia para Uberlândia e região com qualidade e responsabilidade.
>
> A CBE oferece atendimento diferenciado e personalizado a seus clientes, estudando as melhores soluções com preços justos e cumprimento de prazos. Instalações Elétricas, Projetos Elétricos, Gerenciamento Energético, Consultorias e Comissionamentos são atividades de destaque da CBE, firmando compromissos e consolidando parcerias com seus clientes e fornecedores.

### Missão, Visão e Valores
- **Missão:** Oferecer produtos e serviços com qualidade, pontualidade e valores competitivos.
- **Visão:** Ser referência no mercado de Soluções em Engenharia Elétrica e Instalações de Geradores Fotovoltaicos, atendendo às expectativas dos clientes.
- **Valores:** Trabalhar com responsabilidade, comprometimento, inovação, segurança e respeitando os nossos profissionais, clientes e o meio ambiente.

---

## 3. Contatos e Canais

| Canal | Informação Padrão (extraída de `/contato`) | Inconsistências no Site Atual |
| --- | --- | --- |
| Telefone fixo | `(34) 3225-7667` | Link do rodapé aponta para `callto:92100659` (número diferente e protocolo antigo) |
| Celular / WhatsApp 1 | `(34) 99210-0659` | Em `/empresa` e `/trabalhe-conosco` está sem o 9º dígito; em `/parceiros` está digitado errado como `(34) 9210-0569` |
| Celular / WhatsApp 2 | `(34) 99165-7769` | Em `/empresa`, `/parceiros` e `/trabalhe-conosco` está sem o 9º dígito (`9165-7769`) |
| E-mail | `contato@cbe.eng.br` | Consistente em todas as páginas |
| LinkedIn | `https://www.linkedin.com/company/corr%C3%AAa-barbosa-engenharia-s-s-ltda` | Presente em `/empresa`, `/contato`, `/trabalhe-conosco` e links da Home |

---

## 4. Portfólio de Produtos e Serviços (4 Pilares)

### 4.1. Projetos e Laudos
**Descrição:** Com projetos bem feitos, detalhados e exequíveis pode-se fazer um melhor planejamento da execução e minimizar custos e tempo. O projeto deve assegurar que todas as expectativas do cliente sejam traduzidas em documentos técnicos. A Corrêa Barbosa Engenharia aplica conceitos modernos e discute as premissas com o cliente para garantir a satisfação e cumprimento do objetivo proposto.

**Projetos:**
- Projeto de cabines de medição e subestações
- Projetos elétricos industrial, predial e residencial
- Projeto de sistemas alternativos de geração de energia
- Projetos luminotécnicos
- Estudos de seletividade
- Projetos de distribuição de energia e iluminação pública
- Projetos de aterramento e Sistema de Proteção contra Descargas Atmosféricas (SPDA)
- Projetos de sistemas especiais (SDAI, CFTV, Controle de Acesso e Segurança), dentre outros

**Laudo e Vistoria das Instalações Elétricas:**
- Elaboração do Prontuário das Instalações Elétricas (PIE)
- Relatório Técnico das Inspeções (RTI)
- Laudo técnico das instalações elétricas de Baixa Tensão (BT) e Alta Tensão (AT)
- Auditorias NBR 5410, NBR 5419, NBR 14039, dentre outras
- Perícia técnica relacionada à NR-10 (Norma Regulamentadora nº 10)
- Laudo do Sistema de Proteção contra Descargas Atmosféricas (SPDA)
- Laudo de aterramento das instalações elétricas
- Vistoria das instalações prediais, dentre outros

---

### 4.2. Consultorias e Comissionamento
**Descrição:** A consultoria possui diversas finalidades com o objetivo de suprir o cliente de informações técnicas sobre assuntos de expertise da CBE em Engenharia Elétrica. Ela pode passar pelas fases de projetos, execução, recebimento e manutenção das instalações elétricas de empreendimentos, tendo como produto relatórios com orientações e soluções visando redução de custos, melhoria de processos e manutenibilidade. O comissionamento está presente desde a concepção de um projeto e tem o objetivo de assegurar a performance das instalações, gerando documentos que evidenciam os testes e garantem a qualidade das instalações e a continuidade dos processos.

**Consultorias:**
- Consultoria de gerenciamento energético
- Acompanhamento e realização de contratos de fornecimento de energia
- Estudo de opção tarifária
- Contrato de demanda e consumo
- Diagnóstico energético
- Monitoramento da qualidade de energia elétrica
- Correção do Fator de Potência
- Análise de viabilidade de geração de energias alternativas
- Estratégias de uso de grupos geradores
- Estudo de melhorias e eficiência energética, dentre outros

**Comissionamento das Instalações:**
- Elaboração de procedimentos a serem adotados por instaladoras
- Verificação da fidelidade da execução perante o projeto
- Verificação do desempenho das instalações
- Testes e ensaios em campo
- Comissionamento para certificações das instalações
- Relatórios técnicos de acompanhamento, dentre outros

---

### 4.3. Instalações
**Descrição:** Para as instalações, a CBE conta com profissionais capacitados e com experiência em montagens de sistemas elétricos. A execução dos projetos exige análises precisas, atendimento a legislações vigentes e aplicação das boas práticas de instalação para garantir um sistema confiável e robusto.

**Instalações Elétricas e Complementares:**
- Montagem de infraestruturas de sistemas elétricos
- Montagem de quadros elétricos: Quadros Gerais de Baixa Tensão (QGBT), Quadro de Distribuição de Força (QDF), Quadros de Acionamento de Motores, Quadros de Comando, Quadros de Iluminação e Tomadas, e Quadros Elétricos Especiais
- Instalação de Cabines de Medição e Subestações (PMTs e Transformadores)
- Instalação de Motores e Equipamentos
- Instalação de Sistemas de iluminação e tomadas
- Instrumentação e Controle
- SPDA (Sistema de Proteção contra Descargas Atmosféricas)
- Instalações Industriais (centrais de britagem, concreto, gelo, dentre outros)
- Sistema de correção do fator de potência e instalação de bancos automáticos de capacitores
- Contratos de performance para a redução da energia reativa excedente
- Instalação de grupos geradores
- Manutenção em Grupos Geradores de todas as marcas (Stemac, Caterpillar, Heimer, Maquigeral, Pramac e Atlas GMG)
- Instalação de Sistemas de Ar Condicionado

---

### 4.4. Automação
**Descrição:** Tornar um processo automático permite desde o aumento de produtividade em uma indústria até o conforto e a sofisticação aplicados em uma residência. O crescente melhoramento da tecnologia e popularização da automatização permite soluções práticas e acessíveis.

**Automação Industrial:**
- Automação de processos industriais
- Projetos especiais de automação de máquinas
- Instalação de painéis de automação/comando *(nota: no site original o item estava cortado como "Instalação de painéis de")*

**Automação Predial e Residencial:**
- Controle de iluminação
- Medição remota de energia, água, gás, etc.
- Status e controle de equipamentos
- Lógicas de comando e telas

---

## 5. Cases de Energia Fotovoltaica

Total documentado no site atual: **18 projetos** (9 residenciais e 9 comerciais), somando **326,15 kWp** de potência instalada.

| # | Segmento | Cidade / UF | Local / Cliente | Potência | Imagem Original |
| --- | --- | --- | --- | --- | --- |
| 1 | Residencial | Uberlândia/MG | Bairro Martins | 1,3 kWp | `https://www.cbe.eng.br/img/cases/760578347/Martins.png` |
| 2 | Residencial | Uberlândia/MG | Bairro Santa Mônica | 1,56 kWp | `https://www.cbe.eng.br/img/cases/760578956/Monica.png` |
| 3 | Residencial | Uberlândia/MG | Condomínio Gávea | 3,24 kWp | `https://www.cbe.eng.br/img/cases/760579832/Gavea.png` |
| 4 | Residencial | Uberlândia/MG | Bairro Aparecida | 15,6 kWp | `https://www.cbe.eng.br/img/cases/760580848/Aparecida.jpg` |
| 5 | Comercial | Uberlândia/MG | Escritório MULTIVISI | 27 kWp | `https://www.cbe.eng.br/img/cases/760581429/Multivisi.png` |
| 6 | Comercial | Uberlândia/MG | Showroom Multivisi | 9,36 kWp | `https://www.cbe.eng.br/img/cases/760582176/Comercial_3,96kW_Showroom.jpeg` |
| 7 | Comercial | Uberlândia/MG | Galpão Américo Multivisi | 65,52 kWp | `https://www.cbe.eng.br/img/cases/760582559/Galpao_Americo-62,52kWp.jpeg` |
| 8 | Residencial | Uberlândia/MG | Bairro Umuarama | 10,71 kWp | `https://www.cbe.eng.br/img/cases/760582761/Umuarama_10k71.jpeg` |
| 9 | Residencial | Uberlândia/MG | Condomínio Gávea | 3,96 kWp | `https://www.cbe.eng.br/img/cases/760582885/Comercial_3,96kW_Gavea.jpeg` |
| 10 | Comercial | Uberlândia/MG | Cidwan | 12 kWp | `https://www.cbe.eng.br/img/cases/784601070/Comercial_12kW_Cidwan.jpeg` |
| 11 | Comercial | Uberlândia/MG | Galpão Tibery Multivisi | 6,24 kWp | `https://www.cbe.eng.br/img/cases/784603623/Galpao_Tivery-6,24kWp.jpeg` |
| 12 | Comercial | Uberlândia/MG | Escritório CBE | 9,1 kWp | `https://www.cbe.eng.br/img/cases/1030418203/Comercial_9,1kW_CBE.jpeg` |
| 13 | Comercial | Uberlândia/MG | Metalúrgica | 31,2 kWp | `https://www.cbe.eng.br/img/cases/1030420091/Comercial_31,2kW_Metalurgica.jpeg` |
| 14 | Residencial | Uberlândia/MG | Condomínio Vertical | 40,92 kWp | `https://www.cbe.eng.br/img/cases/1030422891/Condominio_Vertical_40,92kWp.jpg` |
| 15 | Comercial | Prata/MG | Clínica Médica | 17,16 kWp | `https://www.cbe.eng.br/img/cases/1030423613/Comercial_Cl%C3%ADnica_17,16kWp.jpeg` |
| 16 | Residencial | Uberlândia/MG | Condomínio Cyrela | 19,8 kWp | `https://www.cbe.eng.br/img/cases/1030424877/Residencial_Cyrela_19,8kWp.jpeg` |
| 17 | Residencial | Uberlândia/MG | Condomínio Reserva dos Ipês | 5,28 kWp | `https://www.cbe.eng.br/img/cases/1162911368/B.jpeg` |
| 18 | Comercial | Uberlândia/MG | Bairro Tubalina | 46,2 kWp | `https://www.cbe.eng.br/img/cases/1162911632/a.jpeg` |

---

## 6. Clientes, Parceiros e Fornecedores (25 Marcas)

| # | Marca | Logo Atual | Link Atual |
| --- | --- | --- | --- |
| 1 | BRF Foods | `https://cbe.eng.br/images/logos/BRF.png` | `http://www.brf-br.com/global/` |
| 2 | Portal Engenharia | `https://cbe.eng.br/images/logos/Portal.png` | `http://www.portaleng.com.br/` |
| 3 | Conel | `https://cbe.eng.br/images/logos/Conel.png` | `http://www.conel.com.br/2013/pt/site/` |
| 4 | C&A Construtora | `https://cbe.eng.br/images/logos/cea.jpg` | `http://ceaconstrutora.com.br/` |
| 5 | DW Materiais Elétricos | `https://cbe.eng.br/images/logos/dw.gif` | `http://www.eletricadw.com.br/` |
| 6 | Eletricacidade | `https://cbe.eng.br/images/logos/eletricacidade.gif` | `http://www.eletricacidade.com.br/` |
| 7 | Eletromac | `https://cbe.eng.br/images/logos/eletromac.gif` | `http://www.eletromac.com.br/` |
| 8 | H&G Ferramentas | `https://cbe.eng.br/images/logos/hg.gif` | Sem link |
| 9 | HLTS Incorporadora | `https://cbe.eng.br/images/logos/hlts.gif` | `http://www.hltsincorporadora.com.br/` |
| 10 | Le Biscuit | `https://cbe.eng.br/images/logos/lebiscuit.jpg` | `http://www.lebiscuit.com.br/` |
| 11 | Loja Elétrica | `https://cbe.eng.br/images/logos/lojaeletrica.gif` | `http://www.lojaeletrica.com.br/` |
| 12 | Hospital Madrecor | `https://cbe.eng.br/images/logos/madrecor.jpg` | `http://www.madrecor.com.br/` |
| 13 | Marca Registrada | `https://cbe.eng.br/images/logos/marcaregistrada.gif` | `http://marcaregistradaeng.com.br/` |
| 14 | Macrotec | `https://cbe.eng.br/images/logos/macrotec.gif` | Sem link |
| 15 | MGO Rodovias | `https://cbe.eng.br/images/logos/mgo.gif` | `http://www.mgorodovias.com.br/` |
| 16 | Multivisi | `https://cbe.eng.br/images/logos/multivisi.gif` | Sem link |
| 17 | Nova Condomínio | `https://cbe.eng.br/images/logos/NovaCond.png` | `http://www.novacondominio.com.br/` |
| 18 | Patricia Bonaldi | `https://cbe.eng.br/images/logos/patriciabonaldi.gif` | `http://patriciabonaldi.com.br/` |
| 19 | Petrobras | `https://cbe.eng.br/images/logos/petrobras.gif` | Sem link |
| 20 | Play Solutions | `https://cbe.eng.br/images/logos/Play.png` | `http://www.playsolutions.com.br/` |
| 21 | Protefer | `https://cbe.eng.br/images/logos/protefer.gif` | `http://www.protefer.com.br/` |
| 22 | Suprema Adm | `https://cbe.eng.br/images/logos/Suprema.png` | `http://www.supremaadm.com.br/` |
| 23 | Sotreq | `https://cbe.eng.br/images/logos/sotreq.gif` | `http://sotreq.com.br/` |
| 24 | Syngenta | `https://cbe.eng.br/images/logos/syngenta.gif` | `https://www.syngenta.com.br/` |
| 25 | Tratto Condomínios | `https://cbe.eng.br/images/logos/Tratto.png` | `http://www.trattocondominios.com.br/` |

---

## 7. Inventário de Imagens Gerais (Home e Serviços)

- **Favicon:** `https://cbe.eng.br/favicon.png`
- **Banners / Slider da Home:**
  - `https://cbe.eng.br/img/sliderE_energiasolar.png?a`
  - `https://cbe.eng.br/img/sliderA_projetos.png`
  - `https://cbe.eng.br/img/sliderB_consultorias.png`
  - `https://cbe.eng.br/img/sliderC_instalacoes.png`
  - `https://cbe.eng.br/img/sliderD_automacao.png`
  - `https://cbe.eng.br/img/slider_logo.png`
- **Cards da Home:**
  - `https://cbe.eng.br/img/header_projetos.jpg`
  - `https://cbe.eng.br/img/header_laudos.jpg`
  - `https://cbe.eng.br/img/header_comissionamento.jpg`
  - `https://cbe.eng.br/img/header_automacao.jpg`
- **Ilustrações de Serviços (`/produtos-e-servicos`):**
  - `https://www.cbe.eng.br/img/ps_1.jpg` (Projetos e Laudos)
  - `https://www.cbe.eng.br/img/ps_2.jpg` (Consultorias e Comissionamento)
  - `https://www.cbe.eng.br/img/ps_3.jpg` (Instalações)
  - `https://www.cbe.eng.br/img/ps_4.jpg` (Automação)

---

## 8. Pontos de Atenção para o Novo Site (`NEW-CBE`)

1. **Validar contatos oficiais:** confirmar se `(34) 3225-7667`, `(34) 99210-0659`, `(34) 99165-7769` e `contato@cbe.eng.br` continuam ativos e qual número será o botão principal de WhatsApp.
2. **Atualizar posicionamento:** o slogan atual ("Uma nova empresa...") pode estar defasado considerando os anos de mercado da CBE.
3. **Substituir formulários quebrados:** o formulário de `/trabalhe-conosco` (Podio) está inativo; criar formulários nativos no novo site para Contato, Parceiros e Trabalhe Conosco.
4. **Atualizar marcas e cases:** confirmar se há novos cases recentes (além dos 18 solares) e se todos os 25 clientes/parceiros permanecem na vitrine (substituindo os `.gif` antigos por SVGs ou PNGs em alta resolução).
5. **Confirmar serviços atuais:** validar se "Instalação de Sistemas de Ar Condicionado" e "Energia Fotovoltaica" continuam no escopo principal e se há novos serviços (como mobilidade elétrica, BESS, subestações de grande porte, etc.).
