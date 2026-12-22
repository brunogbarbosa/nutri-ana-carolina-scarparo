# Ana Carolina Scarparo | Nutricionista em Londrina

Site editorial de Ana Carolina Scarparo (@nutrianascarparo), desenvolvido em Next.js (App Router), React e TypeScript a partir do template Editorial Oliva Premium. A página apresenta o atendimento com foco em saúde da mulher, obesidade e emagrecimento — estratégias para resultados que vão além da balança —, o processo de agendamento pelo WhatsApp, respostas a dúvidas e o contato. Londrina (PR), presencial e online, conforme o perfil público dela.

## Desenvolvimento

```bash
npm ci
npm run dev
```

## Build e verificação

```bash
npm run build
npm run typecheck
```

O workflow `.github/workflows/verify.yml` roda build, typecheck e validação de interface (Chromium + axe) no GitHub Actions a cada push.

## Deploy na Vercel

1. Importe este repositório na Vercel (framework detectado: Next.js, ver `vercel.json`).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL` com a URL pública final (usada em metadados/Open Graph).
3. Deploy automático a cada push na branch principal.

## Dados e pendências

- WhatsApp confirmado no link da bio do Instagram: +55 43 99640-9922 (wa.me/5543996409922). Todos os CTAs apontam para ele, com mensagem pré-preenchida.
- Nome, cidade (Londrina/PR), modalidade (presencial e online) e focos (saúde da mulher, obesidade, emagrecimento) conforme nome e bio do perfil público.
- CRN, endereço do consultório e valores NÃO confirmados nas fontes públicas — não afirmados no site.
- Paleta extraída das fotos públicas dela (oliva escuro #2e2b1c, oliva #5c6142, amarelo vitral #dfae3f, marrom #9a5b33 e marfim) — interpretação visual.
- Monograma "AS" vetorial criado para este site (arco + AS + ponto marrom); não é logo oficial — substituir pelo arquivo oficial se ela fornecer.
- Sem imagem OG por padrão (padrão do template); adicionar se solicitado.
- Confirmar com a profissional: CRN, endereço, valores e textos antes da divulgação oficial.
