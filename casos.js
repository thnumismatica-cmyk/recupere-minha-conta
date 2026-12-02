/*
 * Recupere Minha Conta: outros golpes e crimes digitais
 * Base única usada pelo site (index.html) e pela cartilha.
 * Revisão: dezembro de 2026. Regras do Pix conferidas em comunicados do Banco Central
 * (MED com botão de contestação desde 1º/10/2025; MED 2.0, com rastreamento entre contas, obrigatório desde 2/2/2026; BC Protege+ desde 1º/12/2025).
 */
window.CASOS = {
  revisao: "dezembro de 2026",
  casos: [
    /* ============================== PIX POR GOLPE ============================== */
    {
      id: "pix-golpe",
      titulo: "Fiz um Pix por causa de um golpe",
      chamada: "Falso parente, venda falsa, falso investimento, falsa central",
      cor: "#0b6e5a",
      resumo: "Quem foi enganado e fez um Pix pode pedir a devolução pelo Mecanismo Especial de Devolução, o MED, criado pelo Banco Central. Ele serve para golpe, fraude e coerção. O pedido é feito no aplicativo do seu próprio banco e o tempo é decisivo: quanto antes, maior a chance de ainda haver saldo na conta do golpista.",
      agora: [
        "<b>Pare de transferir.</b> Não faça nenhum novo pagamento, mesmo que o golpista prometa devolver, cobre uma \"taxa de liberação\" ou ameace. Encerre a conversa.",
        "<b>Conteste o Pix no aplicativo do seu banco, imediatamente.</b> Desde outubro de 2025, todo banco é obrigado a ter no aplicativo o botão de contestação do Pix, que aciona o MED. Abra o comprovante da transferência e procure a opção de contestar ou de informar golpe. Se não encontrar, ligue para o banco pelo número oficial, no verso do cartão ou no aplicativo.",
        "Informe que foi <b>golpe</b> e descreva em poucas linhas o que aconteceu. Anote o <b>número de protocolo</b>.",
        "Ao receber a contestação, o banco de quem recebeu o dinheiro deve <b>bloquear os valores</b> que ainda estiverem na conta, inclusive valores parciais. Desde fevereiro de 2026, com o chamado <b>MED 2.0</b>, o rastreamento alcança também as contas para onde o golpista repassou o dinheiro, o que aumenta a chance de bloqueio.",
        "Guarde as provas: comprovante do Pix, chave usada pelo golpista, conversas, perfis, anúncios e números de telefone. Não apague nada."
      ],
      depois: [
        "Registre o <b>boletim de ocorrência</b>, pela delegacia eletrônica do seu estado ou numa delegacia, e informe o número do protocolo do banco.",
        "Acompanhe a contestação no aplicativo. Os bancos têm até <b>7 dias</b> para analisar e, sendo aceita, a devolução ocorre em até <b>11 dias</b> da contestação, total ou parcial, conforme o saldo encontrado.",
        "O prazo para pedir a devolução pelo MED é de até <b>80 dias</b> da transferência, mas não espere: o dinheiro costuma ser repassado em minutos para outras contas.",
        "Se o banco não registrar a contestação ou não responder, reclame na <b>ouvidoria</b> do banco e no <b>Banco Central</b> (pelo Meu BC ou pelo telefone 145). Também é possível registrar reclamação no consumidor.gov.br.",
        "Desconfie de quem oferecer, depois, \"recuperar o dinheiro\" mediante pagamento. Esse é um novo golpe."
      ],
      direito: [
        "Conforme as circunstâncias, quem engana a vítima para obter um Pix pratica <b>estelionato</b>, e, quando o engano ocorre por redes sociais, telefone ou mensagens, <b>fraude eletrônica</b> (art. 171, § 2º-A, do Código Penal, com pena de 4 a 8 anos de reclusão e multa). Se houve ameaça para forçar o pagamento, pode haver <b>extorsão</b> (art. 158).",
        "O MED não garante a devolução: ele depende de haver saldo na conta de destino ou nas contas para onde o dinheiro foi repassado. A eventual responsabilidade do banco por não ter impedido a fraude é analisada caso a caso pela Justiça, conforme tenha havido ou não falha na segurança do serviço."
      ],
      links: [
        { rotulo: "Pix e MED no Banco Central", url: "https://www.bcb.gov.br/estabilidadefinanceira/pix" },
        { rotulo: "Reclamar no Banco Central (Meu BC)", url: "https://www.bcb.gov.br/meubc/faleconosco" },
        { rotulo: "consumidor.gov.br", url: "https://www.consumidor.gov.br" }
      ],
      atencao: [
        "O MED não serve para erro de digitação, arrependimento ou desacordo comercial comum. Para Pix feito por engano, veja a situação \"Fiz um Pix para a pessoa errada\"."
      ]
    },

    /* ============================== PIX ERRADO ============================== */
    {
      id: "pix-errado",
      titulo: "Fiz um Pix para a pessoa errada",
      chamada: "Chave digitada errada, valor errado, destinatário errado",
      cor: "#2f6fdf",
      resumo: "Pix feito por engano não é golpe, e por isso o MED não se aplica. A devolução depende de quem recebeu, mas há caminhos para pedir e, se a pessoa se recusar, para cobrar na Justiça.",
      agora: [
        "Confira no comprovante o <b>nome</b> e a <b>instituição</b> de quem recebeu. Eles aparecem no próprio comprovante.",
        "Peça ao seu banco que <b>intermedeie o contato</b> com o banco do recebedor, explicando que foi um erro. Anote o protocolo.",
        "Se você conhece a pessoa ou tem um meio de contato seguro, peça a devolução de forma educada e objetiva. A devolução deve ser feita pela opção <b>Devolver</b>, no próprio comprovante do Pix recebido."
      ],
      depois: [
        "Guarde o comprovante e todas as conversas. Elas provam o erro e o pedido de devolução.",
        "Se a pessoa não devolver, procure o <b>Juizado Especial Cível</b> da sua cidade. Para valores de até 20 salários mínimos, é possível entrar sem advogado. O fundamento é o enriquecimento sem causa (art. 884 do Código Civil).",
        "Se a pessoa, ciente do erro, se recusar a devolver, a conduta pode configurar <b>apropriação de coisa havida por erro</b> (art. 169 do Código Penal). Nesse caso, registre o boletim de ocorrência."
      ],
      direito: [
        "Não existe, nas regras do Pix, obrigação automática de devolução nem estorno feito pelo banco em caso de erro do pagador. A via é o pedido amigável e, sem acordo, a cobrança judicial."
      ],
      links: [
        { rotulo: "Pix no Banco Central", url: "https://www.bcb.gov.br/estabilidadefinanceira/pix" }
      ],
      atencao: [
        "<b>Golpe do Pix errado ao contrário:</b> alguém diz que mandou dinheiro para você por engano e pede que devolva para outra chave. Nunca devolva para outra chave. Se o crédito existir de fato, devolva apenas pela opção Devolver no comprovante recebido, ou peça ajuda ao seu banco. O golpista costuma depois contestar o Pix original e ficar com os dois valores."
      ]
    },

    /* ============================== DINHEIRO SUMIU ============================== */
    {
      id: "dinheiro-sumiu",
      titulo: "Sumiu dinheiro da minha conta",
      chamada: "Pix, compras ou empréstimos que você não fez",
      cor: "#a3410b",
      resumo: "Transferências, compras ou empréstimos que você não reconhece indicam que alguém acessou sua conta, seu cartão ou seu celular. A prioridade é cortar o acesso do invasor e contestar cada transação o quanto antes.",
      agora: [
        "Ligue para o banco pelo <b>número oficial</b> (no verso do cartão ou no site do banco digitado por você). Peça o <b>bloqueio</b> do aplicativo, dos cartões e do Pix.",
        "Conteste <b>cada transação</b> que você não fez. Para os Pix, use o botão de contestação do aplicativo (MED), informando que a transferência não foi feita por você.",
        "Se o acesso aconteceu pelo celular, coloque-o em <b>modo avião</b> e veja a situação \"Meu celular está sendo controlado à distância\".",
        "Troque as senhas do banco e do e-mail a partir de <b>outro aparelho</b> confiável.",
        "Faça capturas de tela do extrato com as transações contestadas e anote os protocolos."
      ],
      depois: [
        "Registre o <b>boletim de ocorrência</b> e entregue uma cópia ao banco.",
        "Consulte o <b>Registrato</b>, do Banco Central, para ver se abriram contas, chaves Pix ou empréstimos no seu CPF.",
        "Acompanhe a resposta do banco. Se for negada ou demorar, reclame na ouvidoria, no Banco Central e no consumidor.gov.br. Persistindo o prejuízo, procure um advogado, a Defensoria Pública ou o Juizado Especial Cível.",
        "Ative a verificação em duas etapas no e-mail e revise os aparelhos autorizados no aplicativo do banco."
      ],
      direito: [
        "Subtrair valores de uma conta por meio de invasão ou fraude eletrônica pode configurar <b>furto mediante fraude eletrônica</b> (art. 155, § 4º-B, do Código Penal, com pena de 4 a 8 anos de reclusão e multa), além de <b>invasão de dispositivo informático</b> (art. 154-A), conforme o caso.",
        "Pelo Código de Defesa do Consumidor (art. 14) e pela Súmula 479 do Superior Tribunal de Justiça, os bancos respondem, independentemente de culpa, por danos causados por fraudes de terceiros ligadas ao risco da própria atividade. A aplicação depende do caso: a Justiça examina se houve falha na segurança do serviço, como transações muito fora do perfil do cliente, ou se a fraude se deveu exclusivamente à conduta da vítima."
      ],
      links: [
        { rotulo: "Registrato (Banco Central)", url: "https://www.bcb.gov.br/meubc/registrato" },
        { rotulo: "Reclamar no Banco Central", url: "https://www.bcb.gov.br/meubc/faleconosco" },
        { rotulo: "consumidor.gov.br", url: "https://www.consumidor.gov.br" }
      ],
      atencao: [
        "Bancos não ligam pedindo senha, código, instalação de aplicativo ou transferência para \"conta segura\". Se alguém ligar assim, desligue e ligue você para o número oficial."
      ]
    },

    /* ============================== CELULAR CONTROLADO ============================== */
    {
      id: "celular-controlado",
      titulo: "Meu celular está sendo controlado à distância",
      chamada: "Tela se mexendo sozinha, aplicativo de acesso remoto, vírus",
      cor: "#5b3cc4",
      resumo: "Golpistas costumam convencer a vítima, geralmente numa ligação de falsa central do banco, a instalar um aplicativo de acesso remoto. A partir daí, controlam o celular e fazem transferências. Outras vezes, um aplicativo malicioso abusa de permissões do aparelho. O primeiro passo é sempre cortar a conexão.",
      agora: [
        "<b>Corte a internet já:</b> ative o modo avião ou desligue o Wi-Fi e os dados móveis. Se não conseguir, desligue o celular.",
        "De <b>outro aparelho</b>, ligue para o banco pelo número oficial e peça o bloqueio da conta, dos cartões e do Pix. Conteste as transações que não foram feitas por você.",
        "Não use esse celular para banco, e-mail ou senhas até terminar a limpeza.",
        "Ainda desconectado, procure e <b>desinstale aplicativos de acesso remoto</b> que você não usa (por exemplo, AnyDesk, TeamViewer ou qualquer aplicativo de \"suporte\" instalado a pedido de alguém) e aplicativos que você não reconhece."
      ],
      depois: [
        "<b>No Android:</b> em Configurações, revise os aplicativos com permissão de <b>Acessibilidade</b> e os <b>aplicativos de administrador do dispositivo</b> (o nome varia por fabricante, geralmente em Segurança). Retire a permissão de qualquer aplicativo estranho e desinstale-o. Depois, faça uma verificação com o Google Play Protect, na Play Store.",
        "<b>No iPhone:</b> em Ajustes › Geral › <b>VPN e Gerenciamento de Dispositivo</b>, remova perfis de configuração que você não instalou. Atualize o sistema.",
        "Se os sinais continuarem, faça a <b>restauração de fábrica</b>. Antes, salve apenas fotos e contatos. Depois da restauração, não restaure o backup completo de aplicativos: reinstale um a um, só pelas lojas oficiais.",
        "<b>Antes de restaurar</b>, se o prejuízo for relevante, fotografe a lista de aplicativos instalados e registre o boletim de ocorrência. A restauração apaga vestígios que podem ajudar a investigação; em casos graves, pergunte na delegacia se o aparelho deve ser preservado para perícia.",
        "Troque as senhas do e-mail, do banco e das redes sociais a partir de um aparelho limpo e encerre as sessões abertas em cada conta.",
        "Registre o <b>boletim de ocorrência</b>."
      ],
      direito: [
        "Instalar ou usar programa para obter acesso ao aparelho da vítima e dele retirar dados ou valores pode configurar <b>invasão de dispositivo informático</b> (art. 154-A do Código Penal) e <b>furto mediante fraude eletrônica</b> (art. 155, § 4º-B), conforme o caso."
      ],
      links: [
        { rotulo: "Celular Seguro (gov.br)", url: "https://www.gov.br/celularseguro" }
      ],
      atencao: [
        "Nenhum banco pede que você instale aplicativo de acesso remoto nem que \"teste\" o Pix. Se alguém pedir, é golpe."
      ]
    },

    /* ============================== CELULAR ROUBADO ============================== */
    {
      id: "celular-roubado",
      titulo: "Meu celular foi roubado ou furtado",
      chamada: "Bloquear o aparelho, o chip, os bancos e as contas",
      cor: "#1a8a4a",
      resumo: "Com o celular nas mãos de criminosos, o risco vai além do aparelho: bancos, WhatsApp e e-mail ficam expostos. Os primeiros minutos importam.",
      agora: [
        "Se você cadastrou o celular no <b>Celular Seguro</b>, do governo federal, faça o alerta pelo site ou aplicativo, ou peça a uma pessoa de confiança cadastrada. O alerta bloqueia a linha e os acessos nas instituições que participam do programa.",
        "Ligue para a <b>operadora</b> e peça o bloqueio do chip e um chip novo com o mesmo número.",
        "Ligue para os <b>bancos</b> e peça o bloqueio dos aplicativos e cartões.",
        "Bloqueie ou apague o aparelho a distância: Android em <b>google.com/android/find</b>; iPhone em <b>icloud.com/find</b>, com o Modo Perdido."
      ],
      depois: [
        "Registre o <b>boletim de ocorrência</b> com o número <b>IMEI</b> do aparelho (na caixa ou na nota fiscal) e peça à operadora o bloqueio do IMEI.",
        "Troque as senhas do e-mail, do banco e das redes sociais e encerre a sessão do aparelho roubado em cada conta. Os roteiros de cada conta estão no início deste site.",
        "Recupere o WhatsApp no aparelho novo, com o chip novo."
      ],
      direito: [
        "O boletim de ocorrência é necessário para o bloqueio do IMEI e costuma ser exigido por bancos e seguradoras."
      ],
      links: [
        { rotulo: "Celular Seguro (gov.br)", url: "https://www.gov.br/celularseguro" },
        { rotulo: "Encontre meu dispositivo (Android)", url: "https://www.google.com/android/find" },
        { rotulo: "Buscar iPhone", url: "https://www.icloud.com/find" }
      ],
      atencao: [
        "Cadastre-se no Celular Seguro antes de precisar. O cadastro é rápido e usa a conta gov.br."
      ]
    },

    /* ============================== COMPRA FALSA ============================== */
    {
      id: "compra-falsa",
      titulo: "Comprei em site ou anúncio falso",
      chamada: "Produto que nunca chegou, loja falsa, boleto falso",
      cor: "#c2410c",
      resumo: "O caminho depende da forma de pagamento. Cartão de crédito permite contestar a compra; Pix por venda falsa pode ser contestado pelo MED; boleto falso exige contato imediato com o banco.",
      agora: [
        "<b>Cartão de crédito:</b> conteste a compra no aplicativo ou na central do cartão, informando que o site era falso, e peça o bloqueio do cartão se você digitou os dados nele.",
        "<b>Pix:</b> conteste pelo botão de contestação do aplicativo (MED), informando golpe. Veja a situação \"Fiz um Pix por causa de um golpe\".",
        "<b>Boleto:</b> ligue para o seu banco imediatamente e informe o pagamento de boleto falso. Confira no comprovante o nome do beneficiário e o banco emissor.",
        "Salve as provas: endereço do site, anúncio, conversas, comprovante e e-mails de confirmação."
      ],
      depois: [
        "Registre o <b>boletim de ocorrência</b>.",
        "Se a empresa existe e não entregou, registre reclamação no <b>Procon</b> e no <b>consumidor.gov.br</b>.",
        "Se você digitou senhas ou dados do cartão no site falso, troque as senhas e acompanhe a fatura."
      ],
      direito: [
        "Anunciar produto inexistente para receber pagamento configura, em regra, <b>estelionato</b>, e, quando praticado pela internet, pode configurar <b>fraude eletrônica</b> (art. 171, § 2º-A, do Código Penal)."
      ],
      links: [
        { rotulo: "consumidor.gov.br", url: "https://www.consumidor.gov.br" },
        { rotulo: "Pix e MED no Banco Central", url: "https://www.bcb.gov.br/estabilidadefinanceira/pix" }
      ],
      atencao: [
        "Preço muito abaixo do mercado, pagamento só por Pix e pressa para fechar são os sinais mais comuns de loja falsa."
      ]
    },

    /* ============================== CONTAS EM MEU NOME ============================== */
    {
      id: "identidade",
      titulo: "Abriram contas ou fizeram empréstimos no meu nome",
      chamada: "Dados ou documentos usados por outra pessoa",
      cor: "#2563a6",
      resumo: "Com dados ou documentos vazados, criminosos abrem contas, criam chaves Pix e contratam empréstimos no nome da vítima. O Banco Central oferece ferramentas gratuitas para descobrir e impedir isso.",
      agora: [
        "Acesse o <b>Registrato</b>, do Banco Central, com a conta gov.br, e consulte os relatórios de contas, de chaves Pix e de empréstimos no seu CPF.",
        "Ative o <b>BC Protege+</b>, no Meu BC. Com a proteção ativa, os bancos não podem abrir conta nem incluir você como titular ou representante de uma conta. Ela pode ser desativada quando você quiser abrir uma conta.",
        "Para cada conta, chave ou empréstimo que você não reconhece, entre em contato com a instituição, informe a fraude e peça o encerramento e o cancelamento, com protocolo."
      ],
      depois: [
        "Registre o <b>boletim de ocorrência</b> e envie cópia às instituições.",
        "Se o seu nome foi negativado por dívida que não é sua, guarde os protocolos e procure o Procon, a Defensoria Pública ou o Juizado Especial Cível.",
        "Se você souber que seus dados foram vazados por uma empresa, é possível peticionar à <b>Autoridade Nacional de Proteção de Dados</b> (ANPD)."
      ],
      direito: [
        "Usar dados de outra pessoa para abrir contas ou obter crédito pode configurar <b>falsidade ideológica</b>, <b>uso de documento falso</b> e <b>estelionato</b>, conforme o caso. A Lei Geral de Proteção de Dados (art. 18) garante ao titular o direito de acesso aos seus dados e de correção."
      ],
      links: [
        { rotulo: "Registrato (Banco Central)", url: "https://www.bcb.gov.br/meubc/registrato" },
        { rotulo: "Meu BC e BC Protege+", url: "https://www.bcb.gov.br/meubc" },
        { rotulo: "Autoridade Nacional de Proteção de Dados", url: "https://www.gov.br/anpd/pt-br" }
      ],
      atencao: [
        "O Registrato e o BC Protege+ exigem conta gov.br nível prata ou ouro. Nunca informe sua senha gov.br a terceiros."
      ]
    },

    /* ============================== PERFIL FALSO ============================== */
    {
      id: "perfil-falso",
      titulo: "Criaram um perfil falso se passando por mim",
      chamada: "Perfil ou número de WhatsApp com seu nome e sua foto",
      cor: "#c13584",
      resumo: "Perfis falsos são usados para pedir dinheiro aos seus contatos ou para prejudicar sua reputação. A denúncia na própria plataforma costuma ser o caminho mais rápido para a remoção.",
      agora: [
        "Faça capturas de tela do perfil falso com o <b>endereço</b> (o nome de usuário ou o link) e das mensagens enviadas em seu nome.",
        "<b>Denuncie o perfil na plataforma</b>, escolhendo a opção de que a conta está fingindo ser você. No Instagram e no Facebook, use Denunciar › Está fingindo ser outra pessoa. No WhatsApp, abra a conversa e use Denunciar.",
        "Avise seus contatos por outro canal para que não façam Pix nem enviem dados."
      ],
      depois: [
        "Peça a amigos que também denunciem o perfil.",
        "Registre o <b>boletim de ocorrência</b>, sobretudo se houve pedido de dinheiro ou ofensa à sua reputação.",
        "Se a plataforma não remover, um advogado ou a Defensoria Pública pode pedir à Justiça a remoção e os dados de quem criou o perfil (Marco Civil da Internet, arts. 19 e 22)."
      ],
      direito: [
        "Atribuir-se falsa identidade para obter vantagem ou causar dano pode configurar <b>falsa identidade</b> (art. 307 do Código Penal) e, se houver pedido de dinheiro, <b>estelionato</b> ou fraude eletrônica."
      ],
      links: [
        { rotulo: "SaferNet: orientação gratuita", url: "https://new.safernet.org.br/helpline" }
      ],
      atencao: [
        "Combine com a sua família uma pergunta que só vocês sabem responder. Ela desmascara o falso parente em segundos."
      ]
    },

    /* ============================== IMAGENS ÍNTIMAS ============================== */
    {
      id: "imagens-intimas",
      titulo: "Estão ameaçando divulgar fotos ou vídeos íntimos",
      chamada: "Sextorsão, vazamento de imagens, montagens com inteligência artificial",
      cor: "#9f1239",
      resumo: "Quem ameaça divulgar imagens íntimas para obter dinheiro ou mais imagens comete crime, e a vergonha é dele, não da vítima. Pagar raramente encerra a chantagem. Existem caminhos para remover o conteúdo e responsabilizar o autor.",
      agora: [
        "<b>Não pague e não envie novas imagens.</b> O pagamento costuma gerar novas exigências.",
        "Não apague a conversa: faça capturas de tela das mensagens, do perfil, do número e de qualquer chave Pix informada.",
        "Interrompa o contato e bloqueie o autor <b>depois</b> de salvar as provas.",
        "Se a vítima for <b>criança ou adolescente</b>, os responsáveis devem procurar a delegacia, de preferência especializada, e podem denunciar também ao Disque 100 e à SaferNet."
      ],
      depois: [
        "Registre o <b>boletim de ocorrência</b>.",
        "Se o conteúdo foi publicado, denuncie-o na plataforma. Pelo Marco Civil da Internet (art. 21), a plataforma que, notificada pela vítima, não remove imagens íntimas divulgadas sem autorização pode ser responsabilizada.",
        "Adultos podem usar o <b>StopNCII</b>, ferramenta gratuita que gera uma impressão digital das imagens, sem enviá-las, para que plataformas participantes impeçam sua publicação.",
        "Procure apoio: a <b>SaferNet</b> oferece orientação gratuita e sigilosa. Se precisar de acolhimento emocional, o <b>CVV</b> atende pelo telefone 188."
      ],
      direito: [
        "Exigir dinheiro sob ameaça de divulgar imagens pode configurar <b>extorsão</b> (art. 158 do Código Penal). Divulgar cena de nudez ou sexo sem consentimento é crime (art. 218-C), com pena de 1 a 5 anos de reclusão. Contra a mulher, a violência psicológica (art. 147-B) tem a pena aumentada de metade quando praticada com inteligência artificial ou recurso que altere imagem ou som da vítima (Lei 15.123/2025). Envolvendo criança ou adolescente, aplicam-se os crimes do Estatuto da Criança e do Adolescente."
      ],
      links: [
        { rotulo: "SaferNet: orientação gratuita", url: "https://new.safernet.org.br/helpline" },
        { rotulo: "SaferNet: denúncia anônima", url: "https://new.safernet.org.br/denuncie" },
        { rotulo: "StopNCII", url: "https://stopncii.org" }
      ],
      atencao: [
        "Você não está sozinho e não fez nada que justifique a chantagem. Procurar ajuda cedo é o que mais protege."
      ]
    },

    /* ============================== AMEAÇA E PERSEGUIÇÃO ============================== */
    {
      id: "ameaca",
      titulo: "Estou sendo ameaçado, perseguido ou humilhado na internet",
      chamada: "Ameaças, perseguição, ofensas, cyberbullying",
      cor: "#7c2d12",
      resumo: "Ameaças, perseguição insistente e humilhações repetidas pela internet são crimes. Preservar as provas e registrar a ocorrência permite medidas de proteção e a responsabilização do autor.",
      agora: [
        "Salve as provas: capturas de tela com data, hora e o endereço do perfil ou da publicação.",
        "Use as ferramentas da plataforma: <b>denuncie</b> as publicações, <b>restrinja</b> ou <b>bloqueie</b> o autor e torne seu perfil privado, se preferir.",
        "Se houver risco imediato à sua integridade, ligue <b>190</b>."
      ],
      depois: [
        "Registre o <b>boletim de ocorrência</b>.",
        "Mulheres em situação de violência doméstica ou familiar podem pedir <b>medidas protetivas de urgência</b> (Lei Maria da Penha), inclusive a proibição de contato por meios digitais. A Central de Atendimento à Mulher atende pelo <b>180</b>.",
        "Se a vítima for estudante, comunique também a escola, que deve adotar medidas contra a intimidação sistemática."
      ],
      direito: [
        "Conforme o caso, podem estar presentes os crimes de <b>ameaça</b> (art. 147 do Código Penal), <b>perseguição</b> (art. 147-A), <b>calúnia, difamação e injúria</b> (arts. 138 a 140) e <b>intimidação sistemática virtual</b>, o cyberbullying (art. 146-A, parágrafo único, incluído pela Lei 14.811/2024, com pena de 2 a 4 anos de reclusão e multa, se a conduta não constituir crime mais grave)."
      ],
      links: [
        { rotulo: "SaferNet: orientação gratuita", url: "https://new.safernet.org.br/helpline" }
      ],
      atencao: [
        "Não responda às provocações nem negocie com o agressor. Isso costuma agravar a situação e não ajuda como prova."
      ]
    },

    /* ============================== INVESTIMENTO E EMPREGO FALSOS ============================== */
    {
      id: "investimento-emprego",
      titulo: "Caí num falso investimento ou falso emprego",
      chamada: "Lucro garantido, tarefas pagas, taxa para sacar",
      cor: "#a16207",
      resumo: "Promessas de lucro alto e rápido, ou de dinheiro para curtir vídeos e avaliar produtos, costumam começar com pequenos ganhos para ganhar a confiança e terminar com pedidos de depósitos cada vez maiores e uma \"taxa\" para sacar.",
      agora: [
        "<b>Não faça novos depósitos</b>, inclusive para pagar \"taxa de saque\", \"imposto\" ou \"liberação\". O saque prometido não existe.",
        "Conteste os Pix pelo botão de contestação do aplicativo (MED), informando golpe, começando pelos mais recentes.",
        "Salve as provas: site ou aplicativo usado, grupos, conversas, perfis e comprovantes."
      ],
      depois: [
        "Registre o <b>boletim de ocorrência</b>.",
        "Desconfie de quem oferecer, em seguida, recuperar o dinheiro perdido mediante pagamento. É o mesmo golpe, numa segunda fase.",
        "Avise os grupos e as pessoas que indicaram ou receberam a oferta."
      ],
      direito: [
        "Captar dinheiro com promessa falsa de rendimento configura, em regra, <b>estelionato</b> ou <b>fraude eletrônica</b> (art. 171 do Código Penal), e esquemas em que o ganho depende da entrada de novas pessoas podem configurar <b>crime contra a economia popular</b> (Lei 1.521/1951)."
      ],
      links: [
        { rotulo: "Pix e MED no Banco Central", url: "https://www.bcb.gov.br/estabilidadefinanceira/pix" }
      ],
      atencao: [
        "Nenhum investimento sério garante lucro alto e rápido, e nenhum emprego verdadeiro exige que você pague para trabalhar."
      ]
    },

    /* ============================== DADOS VAZADOS ============================== */
    {
      id: "dados-vazados",
      titulo: "Meus dados ou documentos vazaram",
      chamada: "CPF, documentos, senhas expostos",
      cor: "#475569",
      resumo: "Dados vazados servem de matéria-prima para golpes: contas abertas no seu nome, falsas centrais que sabem seus dados e tentativas de invasão. Não é possível \"desvazar\", mas é possível reduzir muito o risco.",
      agora: [
        "Troque as senhas das contas importantes, começando pelo e-mail, e ative a verificação em duas etapas.",
        "Ative o <b>BC Protege+</b> para impedir a abertura de contas no seu CPF e consulte o <b>Registrato</b>.",
        "Se o vazamento incluiu documentos com foto, registre o <b>boletim de ocorrência</b>. Ele ajuda a provar, no futuro, que contratos feitos em seu nome não foram seus."
      ],
      depois: [
        "Desconfie de ligações e mensagens que citam seus dados para parecer legítimas. Ter seus dados não prova que a pessoa é do banco.",
        "Se o vazamento ocorreu numa empresa, você pode pedir a ela informações sobre o incidente e, sem resposta adequada, peticionar à <b>ANPD</b>.",
        "Revise de tempos em tempos o Registrato e os aparelhos conectados às suas contas."
      ],
      direito: [
        "A Lei Geral de Proteção de Dados obriga as empresas a proteger os dados pessoais e a comunicar à ANPD e aos titulares incidentes que possam causar risco ou dano relevante (art. 48)."
      ],
      links: [
        { rotulo: "Meu BC e BC Protege+", url: "https://www.bcb.gov.br/meubc" },
        { rotulo: "Registrato (Banco Central)", url: "https://www.bcb.gov.br/meubc/registrato" },
        { rotulo: "Autoridade Nacional de Proteção de Dados", url: "https://www.gov.br/anpd/pt-br" }
      ],
      atencao: [
        "Não pague para \"remover seus dados da internet\" em sites desconhecidos. Muitas vezes é outro golpe."
      ]
    }
  ]
};
