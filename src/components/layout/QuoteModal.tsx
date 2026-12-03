import * as React from 'react'
import { toast } from 'sonner'
import { Button, FormField, Input, Modal, Select, Textarea } from '../ui'
import { CBE_INFO } from '../../data/cbeData'

export interface QuoteModalProps {
  open: boolean
  onClose: () => void
  defaultService?: string
}

export function QuoteModal({ open, onClose, defaultService = 'projetos-e-laudos' }: QuoteModalProps) {
  const [name, setName] = React.useState('')
  const [company, setCompany] = React.useState('')
  const [phone, setPhone] = React.useState('')
  const [service, setService] = React.useState(defaultService)
  const [scope, setScope] = React.useState('')
  const [error, setError] = React.useState<string | null>(null)
  const [submitting, setSubmitting] = React.useState(false)

  React.useEffect(() => {
    if (defaultService) setService(defaultService)
  }, [defaultService])

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!name.trim() || !phone.trim()) {
      setError('Informe nome completo e telefone ou WhatsApp para retorno técnico.')
      return
    }
    setError(null)
    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      toast.success('Solicitação recebida. Nossa equipe técnica retornará em horário comercial.')
      setName('')
      setCompany('')
      setPhone('')
      setScope('')
      onClose()
    }, 650)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Solicitar Orçamento Técnico"
      description={`Atendimento direto pela equipe de engenharia da CBE em ${CBE_INFO.region}.`}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            label="Nome completo"
            htmlFor="quote-name"
            required
            error={error && !name.trim() ? 'Campo obrigatório' : undefined}
          >
            <Input
              id="quote-name"
              placeholder="Seu nome"
              value={name}
              hasError={Boolean(error && !name.trim())}
              onChange={(e) => setName(e.target.value)}
            />
          </FormField>

          <FormField
            label="Telefone / WhatsApp"
            htmlFor="quote-phone"
            required
            error={error && !phone.trim() ? 'Campo obrigatório' : undefined}
          >
            <Input
              id="quote-phone"
              placeholder="(34) 99999-9999"
              value={phone}
              hasError={Boolean(error && !phone.trim())}
              onChange={(e) => setPhone(e.target.value)}
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Empresa ou Condomínio" htmlFor="quote-company">
            <Input
              id="quote-company"
              placeholder="Razão social ou residência"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </FormField>

          <FormField label="Frente de Engenharia" htmlFor="quote-service">
            <Select
              id="quote-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              <option value="projetos-e-laudos">Projetos e Laudos</option>
              <option value="consultorias-e-comissionamento">
                Consultorias e Comissionamento
              </option>
              <option value="instalacoes">Instalações Elétricas</option>
              <option value="automacao">Automação Industrial e Predial</option>
              <option value="fotovoltaico">Energia Fotovoltaica</option>
            </Select>
          </FormField>
        </div>

        <FormField
          label="Detalhes técnicos"
          htmlFor="quote-scope"
          hint="Cidade da obra, tensão atendida (BT/AT) ou demanda aproximada."
        >
          <Textarea
            id="quote-scope"
            placeholder="Descreva brevemente o escopo desejado..."
            value={scope}
            onChange={(e) => setScope(e.target.value)}
          />
        </FormField>

        {error && (
          <p className="text-[13px] text-[var(--status-error)]" role="alert">
            {error}
          </p>
        )}

        <div className="flex items-center justify-between gap-3 pt-2 border-t border-[var(--border-hairline)]">
          <a
            href={CBE_INFO.whatsappPrimaryHref}
            target="_blank"
            rel="noreferrer"
            className="text-[13px] font-medium text-[var(--color-primary)] hover:underline tabular-nums"
          >
            Ou fale via WhatsApp: {CBE_INFO.whatsappPrimary}
          </a>
          <div className="flex items-center gap-2">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" loading={submitting}>
              Enviar Pedido
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  )
}
