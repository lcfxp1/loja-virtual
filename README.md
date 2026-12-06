# Vértice Store — loja virtual pronta para configurar

Loja responsiva com catálogo, pesquisa, filtro por categoria, sacola, pedido via WhatsApp e painel admin para adicionar/excluir produtos.

## Publicar no Render
1. Envie estes arquivos para um repositório GitHub seu.
2. No Render, escolha **New + > Blueprint** e conecte o repositório com `render.yaml`.
3. Defina `ADMIN_PASSWORD` como uma senha forte e `WHATSAPP` com DDI + DDD + número (ex.: 5511999999999).
4. Confirme o deploy. O Render cria serviço e disco persistente.

## Painel
Abra `https://SEU-SITE/admin.html` e entre com a senha configurada em `ADMIN_PASSWORD`.

## Rodar localmente
Requer Node.js 20+:
`npm install`
`ADMIN_PASSWORD='senha-forte' WHATSAPP='5511999999999' npm start`

## Observações
- Produtos iniciais são exemplos e podem ser removidos no painel.
- Configure WhatsApp antes de divulgar. Sem número, checkout abre WhatsApp sem destinatário pré-definido.
- O plano free do Render pode suspender o serviço após inatividade. O disco persistente é um recurso separado e pode ter custo; confira valores/condições na conta antes de aprovar.
- Use HTTPS e senha forte; não compartilhe a senha administrativa.
