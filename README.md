# BarberPro

Aplicação web desenvolvida em **Angular** com **Server-Side Rendering (SSR)** e **Tailwind CSS** para gestão de agendamentos, serviços de corte e conta de clientes em barbearias.

- **Demo online:** [barber-pro-seven.vercel.app](https://barber-pro-seven.vercel.app)

![BarberPro Preview](src/assets/mockup-BarberPRO.png)

## Funcionalidades

- **Autenticação com JWT e Route Guards:** fluxo de login protegido por `authGuard` e `loginGuard`, com interceptor para envio de token e loader global (`token.interceptor.ts` e `loader.interceptor.ts`).
- **Agenda e Dashboard (`/`):** visualização de agendamentos marcados.
- **Novo Agendamento (`/newSchedule` e `/appointment`):** criação e acompanhamento de horários.
- **Tipos de Corte (`/typeHairCut`):** cadastro e gerenciamento de serviços.
- **Minha Conta (`/myAccount`):** visualização e atualização de dados do usuário.
- **Feedback visual:** notificações via `ngx-toastr` e componentes reutilizáveis (`input`, `select`, `sidebar`, `window`).

## Tecnologias Utilizadas

- **Framework:** Angular 21 + Angular SSR
- **Linguagem:** TypeScript 5.9
- **Estilização:** Tailwind CSS 3 + SCSS + `@ng-icons/feather-icons`
- **Comunicação & Estado:** RxJS + HTTP Interceptors + `jwt-decode`
- **Qualidade & Testes:** Karma / Jasmine (`.spec.ts`), ESLint e Prettier

## Instalação e Execução

```bash
git clone https://github.com/mrhugohenrique/barberPro.git
cd barberPro
npm install
npm start
```

### Scripts disponíveis

- `npm start` — Inicia o servidor local de desenvolvimento (`ng serve`)
- `npm run build` — Gera o build de produção com suporte a SSR
- `npm test` — Executa os testes unitários com Karma/Jasmine
- `npm run lint` — Executa verificação de tipos TypeScript e ESLint

## Licença

Este projeto está licenciado sob a licença MIT — veja o arquivo [LICENSE](LICENSE) para detalhes.

## Autor

**Hugo Henrique**
- GitHub: [@mrhugohenrique](https://github.com/mrhugohenrique)
- LinkedIn: [linkedin.com/in/mrhugohenrique](https://www.linkedin.com/in/mrhugohenrique/)
