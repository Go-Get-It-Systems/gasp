import { ProductUpdateCatalogSchema, type ProductUpdate } from '@/services/api/schemas/productUpdate.schema';

const catalog = [
  {
    "id": "product-updates-reading-progress",
    "status": "improved",
    "publishedAt": "2026-11-30T00:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "Continue de onde parou nas novidades",
        "summary": "O contador mostra o total de novidades não lidas e a lista mantém sua posição ao voltar de um card.",
        "highlights": [
          "Abrir uma novidade diminui o contador e remove o selo New daquele item.",
          "Responder Yes ou No e voltar mantém você no mesmo trecho da lista.",
          "Leituras e respostas ficam salvas por conta neste aparelho."
        ]
      },
      "en": {
        "title": "Pick up where you left off in updates",
        "summary": "The badge shows the full unread total, and the list keeps its position when you return from an update.",
        "highlights": [
          "Opening an update reduces the count and removes its New label.",
          "After answering Yes or No, return to the same place in the list.",
          "Read status and feedback are saved per account on this device."
        ]
      }
    }
  },
  {
    "id": "business-campaign-likes",
    "status": "released",
    "publishedAt": "2026-11-27T12:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "Curta publicações das marcas",
        "summary": "Agora você pode curtir uma publicação do Business sem gravar uma reação.",
        "highlights": [
          "Toque no coração para curtir e toque novamente para desfazer.",
          "Sua curtida fica salva na sua conta.",
          "Com a publicação aberta, a contagem é atualizada a cada cinco segundos, conforme a conexão."
        ],
        "actionLabel": "Explorar marcas"
      },
      "en": {
        "title": "Like brand posts",
        "summary": "You can now like a Business post without recording a video reaction.",
        "highlights": [
          "Tap the heart to like a post and tap again to undo.",
          "Your likes stay saved to your account.",
          "While a post is open, the count refreshes every five seconds, depending on your connection."
        ],
        "actionLabel": "Explore brands"
      }
    },
    "featured": true,
    "actionRoute": "/(tabs)/discover"
  },
  {
    "id": "camera-hold-reliability",
    "status": "improved",
    "publishedAt": "2026-11-27T12:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "Grave com um toque mais estável",
        "summary": "Pequenos movimentos do dedo dentro do botão não devem mais interromper sua gravação.",
        "highlights": [
          "Segure o botão sem precisar pressionar com força.",
          "Solte para encerrar; o limite de dez segundos continua valendo.",
          "Um gesto cancelado não tira uma foto por acidente."
        ],
        "actionLabel": "Abrir câmera"
      },
      "en": {
        "title": "More reliable press-and-hold recording",
        "summary": "Small finger movements within the record button no longer interrupt your recording.",
        "highlights": [
          "Hold the button without pressing harder.",
          "Release to stop; the ten-second limit still applies.",
          "A cancelled gesture no longer takes an accidental photo."
        ],
        "actionLabel": "Open camera"
      }
    },
    "actionRoute": "/(tabs)/camera"
  },
  {
    "id": "reaction-reveal-playback",
    "status": "improved",
    "publishedAt": "2026-11-27T12:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "Reações começam no momento certo",
        "summary": "Novas montagens de reação começam na revelação do gasp, sem a espera preta inicial da contagem regressiva.",
        "highlights": [
          "Imagem e voz da reação são cortadas no mesmo ponto para preservar a sincronia.",
          "O gasp aparece em cima e a reação embaixo nas novas montagens verticais.",
          "Vídeos já gerados não são alterados por esta correção."
        ]
      },
      "en": {
        "title": "Reactions start at the right moment",
        "summary": "New reaction composites start when the gasp is revealed, without the countdown’s initial black interval.",
        "highlights": [
          "The reaction video and voice are trimmed together to preserve sync.",
          "New vertical composites show the gasp above the reaction.",
          "Previously generated videos are unchanged."
        ]
      }
    }
  },
  {
    "id": "business-guidance-navigation",
    "status": "improved",
    "publishedAt": "2026-11-27T12:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "Encontre os próximos gasps das marcas",
        "summary": "As orientações de seguir marcas e os atalhos entre Discover e Gasps ficaram mais claros.",
        "highlights": [
          "“Ir para Gasps” e “Explorar marcas” agora abrem a aba correta.",
          "Depois de seguir, as próximas campanhas da marca podem chegar à sua caixa de entrada.",
          "Publicações anteriores continuam disponíveis para assistir, mas seguir não entrega campanhas antigas."
        ],
        "actionLabel": "Abrir Discover"
      },
      "en": {
        "title": "Find the next gasps from your brands",
        "summary": "Following guidance and shortcuts between Discover and Gasps are clearer.",
        "highlights": [
          "“Go to Gasps” and “Explore brands” now open the correct tab.",
          "After following a brand, its next campaigns can arrive in your inbox.",
          "Earlier posts remain available to watch; following does not deliver past campaigns."
        ],
        "actionLabel": "Open Discover"
      }
    },
    "actionRoute": "/(tabs)/discover"
  },
  {
    "id": "business-studio-workspaces",
    "status": "improved",
    "publishedAt": "2026-11-27T12:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "Mais controle no Business Studio",
        "summary": "Quem administra empresas pode alternar entre elas e acompanhar os resultados de cada campanha.",
        "highlights": [
          "A empresa selecionada define campanhas, reações, métricas e o destino de novas publicações.",
          "Os contadores de aberturas e reações agora mostram os valores corretos.",
          "Fechar a reprodução de uma reação recebida volta à lista, sem a tela preta."
        ]
      },
      "en": {
        "title": "More control in Business Studio",
        "summary": "Business owners can switch between their brands and track each campaign’s results.",
        "highlights": [
          "The selected brand controls campaigns, reactions, metrics and where new posts are created.",
          "Open and reaction counters now show the correct values.",
          "Closing a received reaction returns to the list without a black screen."
        ]
      }
    }
  },
  {
    "id": "business-video-previews",
    "status": "improved",
    "publishedAt": "2026-11-27T12:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "Veja mais antes de abrir uma publicação",
        "summary": "Publicações de vídeo do Business agora mostram uma imagem do próprio vídeo na lista.",
        "highlights": [
          "As capas aparecem sem reproduzir áudio na lista.",
          "Ao abrir a publicação, o espaço da mídia acompanha a proporção do arquivo.",
          "Faixas ou desfoque já gravados no arquivo continuam fazendo parte do vídeo."
        ],
        "actionLabel": "Ver publicações"
      },
      "en": {
        "title": "Preview posts before opening them",
        "summary": "Business video posts now show a still frame from the video in the list.",
        "highlights": [
          "Covers appear without playing audio in the list.",
          "When you open a post, the media area follows the file’s aspect ratio.",
          "Borders or blur already recorded into a file remain part of that video."
        ],
        "actionLabel": "Browse posts"
      }
    },
    "actionRoute": "/(tabs)/discover"
  },
  {
    "id": "business-discovery-and-reactions",
    "status": "released",
    "publishedAt": "2026-11-27T12:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "Descubra marcas e participe das campanhas",
        "summary": "O Discover reúne perfis de marcas, publicações e a opção de seguir para receber novas campanhas.",
        "highlights": [
          "Abra o perfil da marca para ver sua descrição, seguidores e publicações.",
          "Grave ou escolha uma reação em vídeo para uma campanha recebida.",
          "Autorizar destaque na galeria é uma escolha separada do envio da reação."
        ],
        "actionLabel": "Descobrir marcas"
      },
      "en": {
        "title": "Discover brands and join their campaigns",
        "summary": "Discover brings together brand profiles, posts and the option to follow for future campaigns.",
        "highlights": [
          "Open a brand profile to see its description, followers and posts.",
          "Record or choose a video reaction for a received campaign.",
          "Permission to feature your reaction in the gallery is separate from sending it."
        ],
        "actionLabel": "Discover brands"
      }
    },
    "actionRoute": "/(tabs)/discover"
  },
  {
    "id": "private-media-and-featuring-consent",
    "status": "improved",
    "publishedAt": "2026-11-27T12:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "Mais controle sobre suas reações",
        "summary": "O acesso às mídias é protegido, e você controla a autorização de destaque das suas reações do Business.",
        "highlights": [
          "Sem autorização, a empresa não pode destacar sua reação.",
          "Retire a autorização em Minhas reações de campanhas para remover o destaque e a exibição na galeria.",
          "Retirar a autorização não apaga cópias que já tenham sido salvas."
        ]
      },
      "en": {
        "title": "More control over your reactions",
        "summary": "Media access is protected, and you control permission to feature your Business reactions.",
        "highlights": [
          "A brand cannot feature your reaction without your permission.",
          "Withdraw permission in My campaign reactions to remove featuring and gallery visibility.",
          "Withdrawing permission does not delete copies already saved."
        ]
      }
    }
  },
  {
    "id": "foreground-live-updates",
    "status": "improved",
    "publishedAt": "2026-11-27T12:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "Atualizações ao voltar para o app",
        "summary": "A conexão e os avisos de novas atividades são reconectados ao retornar ao GASP.",
        "highlights": [
          "Mensagens e campanhas continuam recebendo atualizações após voltar do segundo plano.",
          "A conexão ainda depende da disponibilidade da rede."
        ]
      },
      "en": {
        "title": "Updates when you return to GASP",
        "summary": "The connection and new-activity listeners reconnect when you return to the app.",
        "highlights": [
          "Messages and campaigns keep receiving updates after returning from the background.",
          "Connectivity still depends on your network."
        ]
      }
    }
  },
  {
    "id": "october-fullscreen-reaction-preview",
    "status": "improved",
    "publishedAt": "2026-10-23T12:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "Reações com mais espaço na tela",
        "summary": "A prévia passou a mostrar o gasp em cima e sua reação embaixo, em duas metades verticais.",
        "highlights": [
          "O visualizador ocupa a tela inteira no iPhone.",
          "Os controles da prévia ficaram mais discretos e organizados."
        ]
      },
      "en": {
        "title": "More room for reactions",
        "summary": "The preview now places the gasp above your reaction in two vertical halves.",
        "highlights": [
          "The viewer fills the iPhone screen.",
          "Preview controls are simpler and more clearly arranged."
        ]
      }
    }
  },
  {
    "id": "october-reaction-status",
    "status": "improved",
    "publishedAt": "2026-10-12T12:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "O estado do gasp acompanha sua reação",
        "summary": "Reagir pelo Chat também atualiza o gasp como respondido.",
        "highlights": [
          "O app avisa quando o gasp já foi respondido em outro aparelho.",
          "Gasps de visualização única saem da lista pendente após serem revelados."
        ]
      },
      "en": {
        "title": "Gasp status follows your reaction",
        "summary": "Reacting from Chat also marks the gasp as answered.",
        "highlights": [
          "The app tells you when a gasp was answered on another device.",
          "View-once gasps leave the pending list after being revealed."
        ]
      }
    }
  },
  {
    "id": "october-recording-feedback",
    "status": "improved",
    "publishedAt": "2026-10-11T12:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "Mais clareza ao abrir e gravar",
        "summary": "A contagem regressiva e o indicador de gravação ajudam a acompanhar cada etapa da reação.",
        "highlights": [
          "A contagem aparece junto ao dedo antes da revelação.",
          "O REC aparece apenas quando a câmera está gravando.",
          "A captura tenta novamente quando a câmera ainda não está pronta."
        ]
      },
      "en": {
        "title": "Clearer viewing and recording feedback",
        "summary": "The countdown and recording indicator help you follow each step of a reaction.",
        "highlights": [
          "The countdown appears by your finger before the reveal.",
          "REC appears only while the camera is recording.",
          "Capture retries when the camera is not ready yet."
        ]
      }
    }
  },
  {
    "id": "october-send-and-view",
    "status": "improved",
    "publishedAt": "2026-10-09T12:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "Envio e reprodução mais claros",
        "summary": "O envio confirma a entrega sem ficar preso em 90%, e vídeos podem tocar durante a gravação da reação.",
        "highlights": [
          "Notificações abrem o gasp correspondente ou informam quando ele não está mais disponível.",
          "A opção de permitir replays ficou mais clara.",
          "Gasps no Chat acompanham o estado recebido do servidor."
        ]
      },
      "en": {
        "title": "Clearer sending and playback",
        "summary": "Sending confirms delivery without getting stuck at 90%, and videos can play while a reaction is recorded.",
        "highlights": [
          "Notifications open the matching gasp or explain when it is no longer available.",
          "The option to allow replays is clearer.",
          "Gasps in Chat follow the status received from the server."
        ]
      }
    }
  },
  {
    "id": "october-business-campaign-flow",
    "status": "improved",
    "publishedAt": "2026-10-09T12:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "Campanhas e consentimento conectados",
        "summary": "O fluxo do Business passou a conectar publicação, recebimento e reações às campanhas.",
        "highlights": [
          "A caixa de campanhas acompanha atualizações e expiração.",
          "Destacar uma reação depende da autorização de quem a enviou.",
          "O histórico permite encontrar suas reações e retirar a autorização, inclusive em outro aparelho."
        ]
      },
      "en": {
        "title": "Connected campaigns and consent",
        "summary": "The Business flow connects publishing, campaign delivery and reactions.",
        "highlights": [
          "The campaign inbox follows updates and expiry.",
          "Featuring a reaction requires permission from its sender.",
          "Your history lets you find your reactions and withdraw permission, including on another device."
        ]
      }
    }
  },
  {
    "id": "october-media-safeguards",
    "status": "improved",
    "publishedAt": "2026-10-09T12:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "Mais cuidado com suas mídias",
        "summary": "A montagem de reações ganhou verificações de acesso e a limpeza de mídias expiradas foi corrigida.",
        "highlights": [
          "A montagem verifica se a reação é sua e se o gasp foi recebido por você.",
          "Arquivos de mídia precisam vir do armazenamento do GASP.",
          "A limpeza também inclui vídeos de reação montados que expiraram."
        ]
      },
      "en": {
        "title": "More safeguards for your media",
        "summary": "Reaction composition gained access checks, and expired-media cleanup was corrected.",
        "highlights": [
          "Composition checks that the reaction is yours and that you received the gasp.",
          "Media files must come from GASP storage.",
          "Cleanup also includes expired composite reaction videos."
        ]
      }
    }
  },
  {
    "id": "september-business-studio-foundation",
    "status": "released",
    "publishedAt": "2026-09-29T12:00:00.000Z",
    "content": {
      "pt-BR": {
        "title": "O início do Business Studio",
        "summary": "A primeira versão do Studio trouxe a base para empresas organizarem campanhas e acompanharem reações.",
        "highlights": [
          "O trabalho começou com telas de campanhas, reações e métricas.",
          "O fluxo foi integrado à API em outubro e refinado nas atualizações seguintes."
        ]
      },
      "en": {
        "title": "The beginning of Business Studio",
        "summary": "The first Studio version laid the foundation for businesses to organize campaigns and follow reactions.",
        "highlights": [
          "The work started with campaign, reaction and metrics screens.",
          "The flow was integrated with the API in October and refined in later updates."
        ]
      }
    }
  },
  {
    id: 'conversation-first-chat',
    status: 'released',
    publishedAt: '2026-08-06T10:00:00.000Z',
    actionRoute: '/(tabs)/chat',
    content: {
      'pt-BR': {
        title: 'Suas conversas vêm primeiro',
        summary: 'O Chat agora organiza suas conversas mais recentes para você retomar de onde parou.',
        highlights: [
          'Encontre conversas ativas antes da lista de amigos.',
          'Veja uma prévia clara da última atividade de cada conversa.',
        ],
        actionLabel: 'Ver minhas conversas',
      },
      en: {
        title: 'Your conversations come first',
        summary: 'Chat now organizes your latest conversations so you can pick up where you left off.',
        highlights: [
          'Find active conversations before your friends list.',
          'See a clear preview of each conversation’s latest activity.',
        ],
        actionLabel: 'View my chats',
      },
    },
  },
  {
    id: 'private-notification-previews',
    status: 'improved',
    publishedAt: '2026-08-03T10:00:00.000Z',
    content: {
      'pt-BR': {
        title: 'Notificações mais privadas',
        summary: 'As prévias de gasps nas notificações agora protegem melhor o seu conteúdo.',
        highlights: [
          'A notificação avisa que chegou algo novo sem revelar a mídia.',
          'Você continua abrindo o gasp no app, no momento certo.',
        ],
      },
      en: {
        title: 'More private notifications',
        summary: 'Gasp previews in notifications now better protect your content.',
        highlights: [
          'Notifications let you know something new arrived without showing the media.',
          'You can still open the gasp in the app when the time is right.',
        ],
      },
    },
  },
  {
    id: 'reaction-watermark',
    status: 'improved',
    publishedAt: '2026-07-24T10:00:00.000Z',
    content: {
      'pt-BR': {
        title: 'Reações compartilhadas levam a marca GASP',
        summary: 'Composições de reação salvas agora incluem uma assinatura visual do GASP.',
        highlights: ['A marca aparece de forma discreta no conteúdo compartilhado.'],
      },
      en: {
        title: 'Shared reactions carry the GASP mark',
        summary: 'Saved reaction composites now include a visual GASP signature.',
        highlights: ['The mark appears discreetly on shared content.'],
      },
    },
  },
  {
    id: 'social-notifications',
    status: 'released',
    publishedAt: '2026-07-15T10:00:00.000Z',
    content: {
      'pt-BR': {
        title: 'Fique por dentro sem perder o momento',
        summary: 'O GASP agora avisa sobre mensagens, gasps, reações e pedidos de amizade.',
        highlights: [
          'Receba avisos no app quando estiver usando o GASP.',
          'Toque em uma notificação para ir direto ao contexto certo.',
        ],
      },
      en: {
        title: 'Stay in the moment, stay up to date',
        summary: 'GASP now lets you know about messages, gasps, reactions, and friend requests.',
        highlights: [
          'Receive in-app alerts while you are using GASP.',
          'Tap a notification to go straight to the right context.',
        ],
      },
    },
  },
  {
    id: 'reaction-composite',
    status: 'released',
    publishedAt: '2026-07-01T10:00:00.000Z',
    content: {
      'pt-BR': {
        title: 'Veja a reação junto com o gasp',
        summary: 'As reações agora podem aparecer ao lado do conteúdo que despertou aquele momento.',
        highlights: [
          'Entenda melhor o contexto por trás de cada reação.',
          'Reviva o gasp e a reação em uma única visualização.',
        ],
      },
      en: {
        title: 'See the reaction with the gasp',
        summary: 'Reactions can now appear alongside the content that sparked the moment.',
        highlights: [
          'Understand the context behind every reaction.',
          'Relive the gasp and reaction in a single view.',
        ],
      },
    },
  },
  {
    id: 'gasp-notifications',
    status: 'released',
    publishedAt: '2026-06-23T10:00:00.000Z',
    content: {
      'pt-BR': {
        title: 'Você não perde mais um gasp',
        summary: 'Novos gasps e reações podem chamar sua atenção mesmo quando você está fora do app.',
        highlights: [
          'Veja avisos no celular quando houver algo esperando por você.',
          'Os indicadores do app mostram onde há novidade.',
        ],
      },
      en: {
        title: 'Never miss a gasp',
        summary: 'New gasps and reactions can get your attention even when you are away from the app.',
        highlights: [
          'See phone alerts when something is waiting for you.',
          'In-app indicators show where something new is happening.',
        ],
      },
    },
  },
  {
    id: 'recording-confidence',
    status: 'improved',
    publishedAt: '2026-06-03T10:00:00.000Z',
    content: {
      'pt-BR': {
        title: 'Mais controle ao gravar uma reação',
        summary: 'A gravação ficou mais clara, com contagem regressiva e sinais visuais de tempo.',
        highlights: [
          'Prepare-se com a contagem antes de começar.',
          'Acompanhe o tempo disponível enquanto grava.',
        ],
      },
      en: {
        title: 'More confidence when recording a reaction',
        summary: 'Recording is clearer with a countdown and visual time cues.',
        highlights: [
          'Get ready with a countdown before recording starts.',
          'Keep track of the time available while you record.',
        ],
      },
    },
  },
  {
    id: 'unread-activity',
    status: 'improved',
    publishedAt: '2026-06-01T10:00:00.000Z',
    actionRoute: '/(tabs)/chat',
    content: {
      'pt-BR': {
        title: 'Veja o que precisa da sua atenção',
        summary: 'Indicadores de novidades e conversas recentes ajudam você a encontrar o que aconteceu.',
        highlights: [
          'As conversas mais recentes aparecem primeiro.',
          'As abas de Gasps e Chat mostram quando há algo novo.',
        ],
        actionLabel: 'Abrir conversas',
      },
      en: {
        title: 'See what needs your attention',
        summary: 'New-activity indicators and recent conversations help you find what happened.',
        highlights: [
          'Your most recent conversations appear first.',
          'Gasps and Chat tabs show when something new is waiting.',
        ],
        actionLabel: 'Open chats',
      },
    },
  },
  {
    id: 'share-gasps',
    status: 'released',
    publishedAt: '2026-05-17T10:00:00.000Z',
    actionRoute: '/(tabs)/camera',
    content: {
      'pt-BR': {
        title: 'Compartilhe um gasp com seus amigos',
        summary: 'Depois de criar uma foto ou vídeo, escolha com quem quer dividir o momento.',
        highlights: [
          'Selecione um ou mais amigos antes de enviar.',
          'Acompanhe o envio sem sair da experiência.',
        ],
        actionLabel: 'Criar um gasp',
      },
      en: {
        title: 'Share a gasp with your friends',
        summary: 'After creating a photo or video, choose who to share the moment with.',
        highlights: [
          'Choose one or more friends before sending.',
          'Follow the send without leaving the experience.',
        ],
        actionLabel: 'Create a gasp',
      },
    },
  },
  {
    id: 'camera-controls',
    status: 'released',
    publishedAt: '2026-05-16T10:00:00.000Z',
    actionRoute: '/(tabs)/camera',
    content: {
      'pt-BR': {
        title: 'A câmera ficou mais sua',
        summary: 'Você ganhou mais maneiras de enquadrar, gravar e guardar seus momentos.',
        highlights: [
          'Use zoom por gesto ao gravar.',
          'Reposicione sua câmera de reação e salve conteúdos quando disponível.',
        ],
        actionLabel: 'Abrir câmera',
      },
      en: {
        title: 'The camera feels more like yours',
        summary: 'You have more ways to frame, record, and keep your moments.',
        highlights: [
          'Use pinch zoom while recording.',
          'Reposition your reaction camera and save content when available.',
        ],
        actionLabel: 'Open camera',
      },
    },
  },
  {
    id: 'camera-capture',
    status: 'released',
    publishedAt: '2026-04-11T10:00:00.000Z',
    actionRoute: '/(tabs)/camera',
    content: {
      'pt-BR': {
        title: 'Capture fotos e vídeos no GASP',
        summary: 'A câmera do GASP permite registrar o momento antes de compartilhá-lo.',
        highlights: ['Alterne entre foto e vídeo sem sair do app.'],
        actionLabel: 'Abrir câmera',
      },
      en: {
        title: 'Capture photos and videos in GASP',
        summary: 'The GASP camera lets you capture the moment before you share it.',
        highlights: ['Switch between photos and video without leaving the app.'],
        actionLabel: 'Open camera',
      },
    },
  },
  {
    id: 'discover-people',
    status: 'released',
    publishedAt: '2026-03-30T10:00:00.000Z',
    actionRoute: '/(tabs)/discover',
    content: {
      'pt-BR': {
        title: 'Descubra pessoas para adicionar',
        summary: 'Ficou mais simples encontrar perfis e começar novas conexões no GASP.',
        highlights: [
          'Busque pessoas pelo nome ou @.',
          'Veja sugestões para expandir sua rede.',
        ],
        actionLabel: 'Descobrir pessoas',
      },
      en: {
        title: 'Discover people to add',
        summary: 'It is easier to find profiles and start new connections on GASP.',
        highlights: [
          'Search for people by name or @.',
          'See suggestions to grow your network.',
        ],
        actionLabel: 'Discover people',
      },
    },
  },
  {
    id: 'friends-and-requests',
    status: 'released',
    publishedAt: '2026-03-29T10:00:00.000Z',
    content: {
      'pt-BR': {
        title: 'Acompanhe amigos e pedidos em um só lugar',
        summary: 'A área de Gasps passou a organizar pedidos, gasps recebidos e reações.',
        highlights: [
          'Aceite ou recuse pedidos de amizade com rapidez.',
          'Veja suas atividades recentes separadas por tipo.',
        ],
      },
      en: {
        title: 'Keep friends and requests in one place',
        summary: 'The Gasps area now organizes requests, received gasps, and reactions.',
        highlights: [
          'Accept or decline friend requests quickly.',
          'See your latest activity organized by type.',
        ],
      },
    },
  },
  {
    id: 'friend-profiles',
    status: 'released',
    publishedAt: '2026-03-29T09:00:00.000Z',
    content: {
      'pt-BR': {
        title: 'Conheça melhor seus amigos',
        summary: 'Perfis de amigos mostram informações compartilhadas e ações relevantes.',
        highlights: [
          'Veja conexões em comum.',
          'Gerencie amizade e segurança a partir do perfil.',
        ],
      },
      en: {
        title: 'Get to know your friends better',
        summary: 'Friend profiles show shared information and relevant actions.',
        highlights: [
          'See connections you have in common.',
          'Manage friendship and safety from the profile.',
        ],
      },
    },
  },
  {
    id: 'chat-and-reactions',
    status: 'released',
    publishedAt: '2026-03-26T10:00:00.000Z',
    actionRoute: '/(tabs)/chat',
    content: {
      'pt-BR': {
        title: 'Converse e reaja em um só lugar',
        summary: 'O GASP passou a reunir mensagens, gasps e reações dentro das conversas.',
        highlights: [
          'Envie mensagens para seus amigos.',
          'Abra um gasp e grave uma reação para responder ao momento.',
        ],
        actionLabel: 'Abrir conversas',
      },
      en: {
        title: 'Chat and react in one place',
        summary: 'GASP now brings messages, gasps, and reactions together in conversations.',
        highlights: [
          'Send messages to your friends.',
          'Open a gasp and record a reaction to answer the moment.',
        ],
        actionLabel: 'Open chats',
      },
    },
  },
  {
    id: 'profile-and-settings',
    status: 'released',
    publishedAt: '2026-02-22T10:00:00.000Z',
    actionRoute: '/(tabs)/profile',
    content: {
      'pt-BR': {
        title: 'Seu perfil, do seu jeito',
        summary: 'O perfil e as configurações chegaram para você acompanhar sua atividade e ajustar o app.',
        highlights: [
          'Veja seu GASP Score e sua atividade.',
          'Acesse configurações e controle seus dados locais.',
        ],
        actionLabel: 'Ver meu perfil',
      },
      en: {
        title: 'Your profile, your way',
        summary: 'Profile and settings arrived so you can follow your activity and adjust the app.',
        highlights: [
          'See your GASP Score and activity.',
          'Open settings and manage your local data.',
        ],
        actionLabel: 'View my profile',
      },
    },
  },
  {
    id: 'hold-to-view',
    status: 'released',
    publishedAt: '2026-02-16T10:00:00.000Z',
    content: {
      'pt-BR': {
        title: 'Gasps para viver no momento',
        summary: 'O GASP nasceu com uma forma mais intencional de ver conteúdo e responder com reação.',
        highlights: [
          'Segure para revelar um gasp.',
          'Responda ao momento com uma reação em vídeo.',
        ],
      },
      en: {
        title: 'Gasps made for the moment',
        summary: 'GASP began with a more intentional way to view content and respond with a reaction.',
        highlights: [
          'Hold to reveal a gasp.',
          'Answer the moment with a video reaction.',
        ],
      },
    },
  },
] as const;

export const PRODUCT_UPDATES: ProductUpdate[] = ProductUpdateCatalogSchema.parse(catalog);
