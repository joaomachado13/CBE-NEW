import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { TechnicalDivider } from '../ui'
import { CBE_INFO, SERVICE_PILLARS } from '../../data/cbeData'

export function Footer() {
  return (
    <footer
      data-theme="dark"
      className="section-dark bg-[var(--surface-canvas)] text-[var(--text-primary)]"
    >
      <div className="mx-auto max-w-[1200px] px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <Link to="/" className="inline-block self-start">
              <img
                src="/assets/logos/cbe-logo-horizontal-escuro.png"
                alt={CBE_INFO.signature}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-[14px] leading-6 text-[var(--text-secondary)] max-w-[320px]">
              Engenharia elétrica industrial, predial, automação e geração fotovoltaica desde 2014,
              com equipe própria da concepção ao comissionamento.
            </p>
            <a
              href={CBE_INFO.linkedinHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white/85 hover:text-white transition-colors duration-[160ms] self-start"
            >
              <span>LinkedIn Oficial</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Institutional Links */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h3 className="font-heading text-[14px] font-semibold text-white tracking-wide">
              Institucional
            </h3>
            <ul className="flex flex-col gap-2.5 text-[14px] text-[var(--text-secondary)]">
              <li>
                <Link to="/empresa" className="hover:text-white transition-colors duration-[160ms]">
                  A Empresa
                </Link>
              </li>
              <li>
                <Link
                  to="/produtos-e-servicos"
                  className="hover:text-white transition-colors duration-[160ms]"
                >
                  Produtos e Serviços
                </Link>
              </li>
              <li>
                <Link to="/cases" className="hover:text-white transition-colors duration-[160ms]">
                  Cases Fotovoltaicos
                </Link>
              </li>
              <li>
                <Link
                  to="/parceiros"
                  className="hover:text-white transition-colors duration-[160ms]"
                >
                  Parceiros
                </Link>
              </li>
              <li>
                <Link
                  to="/trabalhe-conosco"
                  className="hover:text-white transition-colors duration-[160ms]"
                >
                  Trabalhe Conosco
                </Link>
              </li>
            </ul>
          </div>

          {/* Pillars */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="font-heading text-[14px] font-semibold text-white tracking-wide">
              Frentes de Engenharia
            </h3>
            <ul className="flex flex-col gap-2.5 text-[14px] text-[var(--text-secondary)]">
              {SERVICE_PILLARS.map((pillar) => (
                <li key={pillar.id}>
                  <Link
                    to={`/produtos-e-servicos#${pillar.id}`}
                    className="hover:text-white transition-colors duration-[160ms]"
                  >
                    {pillar.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="font-heading text-[14px] font-semibold text-white tracking-wide">
              Contato e Sede
            </h3>
            <ul className="flex flex-col gap-3 text-[14px] text-[var(--text-secondary)] tabular-nums">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-white/60 shrink-0 mt-1" />
                <span>{CBE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-white/60 shrink-0" />
                <a
                  href={CBE_INFO.phoneLandlineHref}
                  className="hover:text-white transition-colors duration-[160ms]"
                >
                  {CBE_INFO.phoneLandline}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-white/60 shrink-0" />
                <a
                  href={CBE_INFO.whatsappPrimaryHref}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors duration-[160ms]"
                >
                  {CBE_INFO.whatsappPrimary} (WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-white/60 shrink-0" />
                <a
                  href={CBE_INFO.emailHref}
                  className="hover:text-white transition-colors duration-[160ms]"
                >
                  {CBE_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4">
          <TechnicalDivider dark />
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-white/60">
            <span>
              {CBE_INFO.signature} — {CBE_INFO.tagline}
            </span>
            <div className="flex items-center gap-4 tabular-nums">
              <Link
                to="/design-system"
                className="hover:text-white transition-colors duration-[160ms]"
              >
                Design System
              </Link>
              <span>Uberlândia, MG</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
