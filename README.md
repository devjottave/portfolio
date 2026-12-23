# Portfólio de João Victor

Site pessoal em português, inglês e espanhol, com tema claro e escuro. Cada projeto tem uma demonstração para testar no navegador, com dados de exemplo.

## Tecnologias

Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, next-intl, next-themes, Lucide e Three.js.

## Rodar no computador

```bash
npm install
npm run dev
```

Depois, abrir http://localhost:3000.

## Onde editar

| O que | Arquivo |
| --- | --- |
| Projetos (adicionar, editar, remover) | `data/projects.ts` |
| Imagens dos projetos (1280 x 800) | `public/projects` |
| Habilidades | `data/skills.ts` |
| Logotipos das habilidades | `public/icons` |
| Experiência e formação | seção `Experience` em `messages` |
| Nome, e-mail e redes sociais | `data/social-links.ts` |
| Textos de cada idioma | `messages/pt.json`, `messages/en.json`, `messages/es.json` |
| Cores dos temas | `app/globals.css` |

Em cada projeto, `demoUrl` aceita uma página do site ou um endereço externo. Com `githubUrl: null`, o cartão mostra "Código privado".

O endereço público usado nos metadados vem da Vercel. Para outro domínio, definir `NEXT_PUBLIC_SITE_URL`.
