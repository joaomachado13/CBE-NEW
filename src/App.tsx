import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/layout/SiteLayout'
import { HomePage } from './pages/HomePage'
import { PhaseTwoPreviewPage } from './pages/PhaseTwoPreviewPage'
import DesignSystemPage from './pages/DesignSystemPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route
            path="/empresa"
            element={
              <PhaseTwoPreviewPage
                title="A Empresa — Corrêa Barbosa Engenharia"
                description="História da sociedade entre os engenheiros Douglas Barbosa e Ricardo Corrêa, atuação desde 2014, missão, visão e valores."
                plannedItems={[
                  'História e liderança técnica (Douglas Barbosa e Ricardo Corrêa)',
                  'Missão, Visão e Valores institucionais',
                  'Diferenciais de mão de obra própria e atendimento consultivo',
                  'Sede em Uberlândia/MG e cobertura no Triângulo Mineiro',
                ]}
              />
            }
          />
          <Route
            path="/produtos-e-servicos"
            element={
              <PhaseTwoPreviewPage
                title="Produtos e Serviços de Engenharia Elétrica"
                description="Detalhamento completo dos 4 pilares de atuação: Projetos e Laudos, Consultorias e Comissionamento, Instalações e Automação."
                plannedItems={[
                  '01. Projetos e Laudos (Subestações, SPDA, PIE, RTI, NBR 5410/5419/14039, NR-10)',
                  '02. Consultorias e Comissionamento (Gerenciamento energético, qualidade de energia e ensaios)',
                  '03. Instalações Elétricas (QGBT, PMTs, bancos de capacitores, grupos geradores e fotovoltaico)',
                  '04. Automação Industrial, Predial e Residencial (Painéis de comando e medição remota)',
                ]}
              />
            }
          />
          <Route
            path="/cases"
            element={
              <PhaseTwoPreviewPage
                title="Portfólio Completo de Cases Fotovoltaicos"
                description="Todos os 18 sistemas documentados somando 326,15 kWp em Uberlândia e Prata/MG, com filtro por segmento e ordenação por potência."
                quoteService="fotovoltaico"
                plannedItems={[
                  'Catálogo integral dos 18 projetos (9 comerciais e 9 residenciais)',
                  'Filtro Liquid Glass (SegmentedControl) + ordenação por kWp',
                  'Visualização ampliada em Modal com ficha técnica de cada obra',
                  'Indicadores consolidados de potência instalada (326,15 kWp)',
                ]}
              />
            }
          />
          <Route
            path="/parceiros"
            element={
              <PhaseTwoPreviewPage
                title="Clientes, Parceiros e Fornecedores"
                description="Rede de 25 marcas que validam o padrão de entrega da CBE e canal direto para cadastro de novos parceiros comerciais."
                plannedItems={[
                  'Vitrine organizada das 25 marcas por segmento (Indústria, Saúde, Construção e Comércio)',
                  'Formulário nativo para cadastro de parceiros e fornecedores',
                  'Telefones padronizados corrigindo as inconsistências do site anterior',
                ]}
              />
            }
          />
          <Route
            path="/contato"
            element={
              <PhaseTwoPreviewPage
                title="Contato Técnico e Comercial"
                description="Atendimento direto com a equipe de engenharia da CBE em Uberlândia/MG e região."
                plannedItems={[
                  'Formulário nativo de solicitação de proposta com validação acessível',
                  'Telefones oficiais padronizados: (34) 3225-7667, (34) 99210-0659 e (34) 99165-7769',
                  'E-mail comercial contato@cbe.eng.br e localização da sede',
                  'Acesso rápido para Trabalhe Conosco',
                ]}
              />
            }
          />
          <Route
            path="/trabalhe-conosco"
            element={
              <PhaseTwoPreviewPage
                title="Trabalhe Conosco — Equipe Técnica CBE"
                description="Envio nativo de candidatura para engenheiros, técnicos eletrotécnicos e eletricistas (substituindo o formulário externo Podio inativo)."
                plannedItems={[
                  'Formulário nativo acessível com seleção de área de atuação',
                  'Campo de anexo de currículo (PDF) com validação de tamanho',
                  'Confirmação imediata via Sonner Toast',
                ]}
              />
            }
          />
        </Route>

        {/* Vitrine interativa do Design System preservada */}
        <Route path="/design-system" element={<DesignSystemPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
