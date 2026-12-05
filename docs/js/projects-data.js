'use strict';

// Descrições e etiquetas dos projetos, completando o que a API do GitHub não traz.
// A ordem daqui é a ordem dos destaques.
const PROJECTS_DATA = [
  {
    "name": "FilmesApi",
    "featured": true,
    "language": "C#",
    "topics": [
      "dotnet",
      "sqlite",
      "docker",
      "hls"
    ],
    "ci": null,
    "pt": "Servidor de streaming para a rede de casa: HLS sob demanda, aceleração por hardware em placa ARM e tela para smart TV antiga.",
    "en": "Home network streaming server: on-demand HLS, hardware acceleration on ARM and a screen for old smart TVs."
  },
  {
    "name": "CofreSenhas",
    "featured": true,
    "language": "Rust",
    "topics": [
      "rust",
      "react",
      "sqlite",
      "docker"
    ],
    "ci": "rust.yml",
    "pt": "Gerenciador de senhas: back-end em Rust (axum), front em React, 2FA e extensão para Firefox.",
    "en": "Password manager: Rust (axum) back end, React front end, 2FA and a Firefox extension."
  },
  {
    "name": "PagaRapido",
    "featured": true,
    "language": "C#",
    "topics": [
      "dotnet",
      "rabbitmq",
      "postgresql",
      "vue",
      "docker"
    ],
    "ci": "dotnet.yml",
    "pt": "Pagamentos assíncronos com Pix simulado: RabbitMQ, workers e atualização em tempo real.",
    "en": "Asynchronous payments with simulated Pix: RabbitMQ, workers and real-time updates."
  },
  {
    "name": "MausMorras",
    "featured": true,
    "language": "C#",
    "topics": [
      "dotnet",
      "jogo",
      "terminal"
    ],
    "ci": null,
    "pt": "Jogo de terminal em português: roguelike de masmorra com simulação de colônia.",
    "en": "Terminal game in Portuguese: dungeon roguelike with colony simulation."
  },
  {
    "name": "PrevisaoCompras",
    "featured": true,
    "language": "C#",
    "topics": [
      "dotnet",
      "sqlite",
      "docker"
    ],
    "ci": "dotnet.yml",
    "pt": "Prevê as compras do mês com média móvel ponderada: worker em segundo plano, API e painel.",
    "en": "Forecasts monthly shopping with a weighted moving average: background worker, API and dashboard."
  },
  {
    "name": "BancoSqsAws",
    "featured": true,
    "language": "C#",
    "topics": [
      "dotnet",
      "aws",
      "sqlite",
      "docker"
    ],
    "ci": "dotnet.yml",
    "pt": "API de estudo de filas com AWS SQS, long polling e entrega ao menos uma vez.",
    "en": "Study API for AWS SQS queues, long polling and at-least-once delivery."
  },
  {
    "name": "SaudeConectada",
    "featured": false,
    "language": "C#",
    "topics": [
      "dotnet",
      "sqlite",
      "docker"
    ],
    "ci": "dotnet.yml",
    "pt": "Plataforma de telemedicina: agendamento de consultas online entre pacientes e médicos.",
    "en": "Telemedicine platform: online appointment booking between patients and doctors."
  },
  {
    "name": "TruCoNsole",
    "featured": false,
    "language": "C#",
    "topics": [
      "dotnet",
      "jogo",
      "terminal"
    ],
    "ci": "dotnet.yml",
    "pt": "Truco paulista no terminal, contra um bot.",
    "en": "Brazilian card game Truco in the terminal, against a bot."
  },
  {
    "name": "TerminalArte",
    "featured": false,
    "language": "C#",
    "topics": [
      "dotnet",
      "terminal"
    ],
    "ci": null,
    "pt": "Animações, jogos e visualizações no terminal, sem dependências externas.",
    "en": "Animations, games and visualisations in the terminal, with no external dependencies."
  },
  {
    "name": "PedraPapelTesoura",
    "featured": false,
    "language": "C#",
    "topics": [
      "dotnet",
      "jogo"
    ],
    "ci": null,
    "pt": "O jogo clássico com API REST, interface Windows Forms e arquitetura em camadas.",
    "en": "The classic game with a REST API, a Windows Forms UI and layered architecture."
  },
  {
    "name": "GerenciamentoFinanceiro",
    "featured": false,
    "language": "C#",
    "topics": [
      "dotnet",
      "ddd"
    ],
    "ci": null,
    "pt": "Controle financeiro pessoal em Windows Forms, organizado com DDD.",
    "en": "Personal finance tracker in Windows Forms, organised with DDD."
  },
  {
    "name": "BingoDosClassificadosAutomotivos",
    "featured": false,
    "language": "HTML",
    "topics": [
      "jogo",
      "web"
    ],
    "ci": null,
    "pt": "Jogo no navegador: ache os clichês de anúncios de carro e feche a cartela.",
    "en": "Browser game: spot the clichés in car ads and complete your bingo card."
  },
  {
    "name": "DanielHoffmannO",
    "featured": false,
    "language": "HTML",
    "topics": [
      "portfolio"
    ],
    "ci": null,
    "pt": "Este perfil e o código deste site.",
    "en": "This profile and the code of this site."
  },
  {
    "name": "daniel-chat-api",
    "featured": false,
    "language": "HTML",
    "topics": [
      "ia",
      "web"
    ],
    "ci": null,
    "pt": "API do chat com IA deste site.",
    "en": "API behind the AI chat on this site."
  }
];
