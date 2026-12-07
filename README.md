# Adson Mozart | ToDo List :memo:

Olá! Seja bem-vindo ao meu projeto de lista de tarefas. É uma aplicação web para criar, concluir, editar e excluir tarefas, construída com React e TypeScript, com foco em componentização e organização do código.

## Sobre o projeto 💻

A ToDo List é uma SPA (Single Page Application) responsiva, pensada para uso em desktop e mobile. As tarefas ficam salvas no `localStorage` do navegador, e uma simulação de requisições com atrasos permite trabalhar os estados de carregamento e processamento como em uma aplicação conectada a uma API.

## O que você encontra aqui 📑

- **Criação de tarefas:** o botão "Nova Tarefa" abre um item já em modo de edição.
- **Edição e exclusão:** altere o título de uma tarefa ou remova-a da lista.
- **Conclusão:** marque as tarefas realizadas, que passam a aparecer riscadas.
- **Resumo:** contadores de tarefas criadas e concluídas.
- **Feedback visual:** skeletons durante o carregamento e spinners ao salvar ou excluir.
- **Persistência:** a lista continua disponível depois de recarregar a página.

## Stack 📚

- React 19 com React Compiler
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Class Variance Authority (CVA) para as variantes dos componentes
- use-local-storage para a persistência dos dados
- vite-plugin-svgr para usar os ícones SVG como componentes
- ESLint

## Como foi construído 🧱

1. Organização das pastas e configuração do Tailwind CSS, com cores, tipografia e sombra personalizadas.
2. Criação dos componentes base: texto, ícone, badge, botões, inputs, card, container e skeleton.
3. Montagem do layout com React Router e `Outlet`.
4. Construção do resumo e da listagem de tarefas.
5. Implementação da criação, edição, conclusão e exclusão, com persistência no `localStorage`.
6. Simulação de API com estados de carregamento e processamento.

### Estrutura de pastas

```text
src/
├── assets/            # ícones e imagens
├── components/        # componentes base reutilizáveis
├── core-components/   # componentes da aplicação (header, lista, item, resumo)
├── helpers/           # funções auxiliares
├── hooks/             # regras de leitura e alteração das tarefas
├── models/            # tipos e constantes da tarefa
└── pages/             # layout e páginas
```

A rota `/componentes` reúne uma vitrine dos componentes base.

## Executar localmente 📋

Você vai precisar de uma versão recente do Node.js e do pnpm.

```bash
git clone https://github.com/AdsonMozart/ToDo-List.git
cd ToDo-List
pnpm install
pnpm dev
```

O Vite mostrará no terminal o endereço local para abrir no navegador.

### Scripts disponíveis

```bash
pnpm dev      # inicia o servidor de desenvolvimento
pnpm build    # verifica os tipos e gera a versão de produção em dist/
pnpm preview  # visualiza localmente a versão de produção
pnpm lint     # verifica o código com ESLint
```

## Vamos conversar? :speaking_head:

Se você tem uma oportunidade, uma ideia ou quer trocar experiências sobre tecnologia, será um prazer conversar.

- **GitHub:** [AdsonMozart](https://github.com/AdsonMozart)
- **LinkedIn:** [mozar7](https://www.linkedin.com/in/mozar7)
- **E-mail:** [mozar7.dev@gmail.com](mailto:mozar7.dev@gmail.com)

---

Desenvolvido por **Adson Mozart Santos Paixão** ✒️
