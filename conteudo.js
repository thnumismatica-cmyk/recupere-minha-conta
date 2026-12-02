/*
 * Recupere Minha Conta — base única de conteúdo
 * Usada pelo site (index.html) e pela cartilha (cartilha.html).
 * Revisão: novembro de 2026. Os aplicativos mudam nomes de menus com frequência;
 * ao atualizar, altere somente este arquivo e os dois materiais se ajustam juntos.
 */
window.CONTEUDO = {
  revisao: "dezembro de 2026",

  /* Imagens ilustrativas. Coloque os arquivos na pasta site/img com estes nomes.
     Se um arquivo não existir, o site e a cartilha simplesmente omitem a imagem. */
  imagens: {
    abertura: { arquivo: "img/abertura.jpg", alt: "Mulher sentada à mesa da cozinha, à noite, olhando preocupada para a tela do celular." },
    chip: { arquivo: "img/chip.jpg", alt: "Mãos colocando um chip na gaveta lateral de um celular." },
    familia: { arquivo: "img/familia.jpg", alt: "Neta ajudando o avô a configurar a segurança do celular, sentados no sofá." },
    golpe: { arquivo: "img/golpe.jpg", alt: "Homem na calçada olhando o celular com expressão desconfiada." },
    provas: { arquivo: "img/provas.jpg", alt: "Mesa organizada com celular, capturas de tela impressas, bloco de anotações e pasta de documentos." },
    biometria: { arquivo: "img/biometria.jpg", alt: "Polegar tocando o sensor de impressão digital de um celular." },
    credito: "Imagens ilustrativas geradas por inteligência artificial. As pessoas retratadas não existem."
  },

  dispositivos: [
    { id: "computador", nome: "Computador" },
    { id: "iphone", nome: "iPhone" },
    { id: "android", nome: "Android" }
  ],

  situacoes: [
    { id: "acesso", nome: "Ainda consigo entrar", descricao: "Notei algo estranho, mas a conta ainda abre para mim." },
    { id: "perdi", nome: "Não consigo mais entrar", descricao: "Trocaram a senha, o e-mail ou o telefone da conta." },
    { id: "roubo", nome: "Meu celular foi perdido ou roubado", descricao: "O aparelho com as contas abertas não está mais comigo." }
  ],

  plataformas: [
    /* ============================== GOOGLE ============================== */
    {
      id: "google",
      nome: "Google e Gmail",
      sigla: "G",
      cor: "#2f6fdf",
      resumo: "A conta do Google guarda o Gmail, as fotos, o YouTube, os contatos e, no Android, o próprio celular. Quem toma essa conta costuma usá-la para redefinir as senhas de todo o resto. Por isso ela é a primeira a ser recuperada.",
      links: [
        { rotulo: "Recuperar conta do Google", url: "https://g.co/recover" },
        { rotulo: "Verificação de segurança", url: "https://myaccount.google.com/security-checkup" },
        { rotulo: "Painel de segurança", url: "https://myaccount.google.com/security" },
        { rotulo: "Contatos de recuperação", url: "https://g.co/recovery-contacts" },
        { rotulo: "Encontre meu dispositivo (Android)", url: "https://www.google.com/android/find" }
      ],
      cenarios: {
        acesso: {
          computador: [
            "Digite <b>myaccount.google.com</b> na barra do navegador. Não use links recebidos por e-mail ou mensagem.",
            "Faça a <b>Verificação de segurança</b> (myaccount.google.com/security-checkup) e siga cada alerta amarelo ou vermelho.",
            "Em <b>Segurança</b>, vá a <b>Como você faz login no Google › Senha</b> e crie uma senha nova, longa e que você nunca usou.",
            "Ainda em <b>Segurança</b>, abra <b>Seus dispositivos › Gerenciar todos os dispositivos</b>. Em cada aparelho que você não reconhece, clique em <b>Sair</b>.",
            "Confira o <b>telefone de recuperação</b> e o <b>e-mail de recuperação</b>. Apague o que não for seu e cadastre os seus.",
            "Abra <b>Atividade recente de segurança</b> e anote data, hora e local de qualquer acesso estranho. Isso servirá de prova.",
            "No Gmail, clique na engrenagem › <b>Ver todas as configurações</b>. Revise as abas <b>Encaminhamento e POP/IMAP</b> (desative encaminhamentos que você não criou), <b>Filtros e endereços bloqueados</b> (apague filtros estranhos) e <b>Contas e importação › Conceder acesso à sua conta</b> (remova quem não deveria estar ali).",
            "Na área de <b>Segurança</b>, revise os aplicativos e serviços de terceiros com acesso à conta e remova os suspeitos.",
            "Ative a <b>Verificação em duas etapas</b> e crie uma <b>chave de acesso</b> (a passkey, que dispensa senha e resiste a sites falsos)."
          ],
          android: [
            "Abra <b>Configurações</b> do celular › <b>Google</b> › <b>Gerenciar sua Conta do Google</b> e toque na aba <b>Segurança</b>.",
            "Toque em <b>Verificação de segurança</b> e resolva cada alerta indicado.",
            "Em <b>Como você faz login no Google › Senha</b>, crie uma senha nova e exclusiva.",
            "Em <b>Seus dispositivos</b>, toque no aparelho desconhecido e escolha <b>Sair</b>.",
            "Confira telefone e e-mail de recuperação e remova o que não for seu.",
            "Os filtros e encaminhamentos do Gmail não aparecem no aplicativo. Abra <b>gmail.com</b> no navegador, ative <b>Versão para computador</b> no menu do navegador e revise as abas citadas no passo do computador.",
            "Ative a <b>Verificação em duas etapas</b> e crie uma <b>chave de acesso</b> neste celular."
          ],
          iphone: [
            "Abra o app <b>Gmail</b> ou <b>Google</b>, toque na sua foto e escolha <b>Gerenciar sua Conta do Google</b>. Se preferir, digite <b>myaccount.google.com</b> no Safari.",
            "Na aba <b>Segurança</b>, faça a <b>Verificação de segurança</b>.",
            "Troque a senha em <b>Como você faz login no Google › Senha</b>.",
            "Em <b>Seus dispositivos</b>, encerre a sessão de qualquer aparelho estranho.",
            "Confira telefone e e-mail de recuperação.",
            "Para revisar filtros e encaminhamentos do Gmail, abra <b>gmail.com</b> no Safari, toque em <b>aA</b> › <b>Solicitar site para computador</b> e revise as configurações.",
            "Ative a <b>Verificação em duas etapas</b> e crie uma <b>chave de acesso</b> (ela fica guardada nas Senhas do iPhone)."
          ]
        },
        perdi: {
          todos: [
            "Procure, no seu e-mail de recuperação e nas mensagens SMS, o alerta de segurança que o Google enviou quando a senha ou o telefone foram trocados. Use a opção do próprio alerta para informar que <b>não foi você</b>. Muitas vezes isso basta para reverter a mudança.",
            "Use um aparelho, um navegador e uma rede (o Wi-Fi de casa, por exemplo) onde você <b>já costumava entrar</b> nessa conta. O Google confia mais em ambientes conhecidos.",
            "Acesse <b>g.co/recover</b> e informe o endereço de e-mail ou o telefone da conta.",
            "Responda a <b>todas</b> as perguntas, sem pular nenhuma. Se não lembrar a resposta exata, dê o palpite mais próximo. Na senha, informe a última de que você se lembra.",
            "Se você tinha <b>contatos de recuperação</b> configurados, escolha essa opção. A pessoa de confiança confirma um código no aparelho dela, sem ter acesso à sua conta.",
            "Quando pedirem um e-mail para contato, informe um endereço ao qual você tenha acesso agora.",
            "Se a primeira tentativa falhar, volte a tentar no mesmo aparelho e na mesma rede, com respostas coerentes. Trocar de aparelho a cada tentativa atrapalha.",
            "Ao recuperar, faça imediatamente os passos de “Ainda consigo entrar”."
          ],
          android: [
            "No celular Android, você também pode iniciar pela tela de login: <b>Configurações › Contas (ou Senhas e contas) › Adicionar conta › Google › Esqueceu o e-mail?</b> ou <b>Esqueceu a senha?</b>."
          ],
          iphone: [
            "No iPhone, você pode iniciar pelo app Gmail: na tela de login, toque em <b>Esqueceu a senha?</b>."
          ]
        },
        roubo: {
          todos: [
            "De outro aparelho, acesse <b>myaccount.google.com</b> › <b>Segurança</b> › <b>Seus dispositivos</b>, toque no celular perdido e escolha <b>Sair</b>.",
            "Troque a senha da conta do Google.",
            "Se o celular era Android, acesse <b>google.com/android/find</b> para tocar, bloquear ou apagar o aparelho. Se era iPhone, use <b>icloud.com/find</b>.",
            "Ligue para a operadora e peça o bloqueio do chip. Assim ninguém recebe seus códigos por SMS."
          ]
        }
      },
      atencao: [
        "O Google não tem atendimento telefônico para recuperar contas pessoais e nunca liga para pedir códigos. Quem oferece esse “serviço” está aplicando golpe.",
        "Não é possível cadastrar contatos de recuperação durante a recuperação. Configure-os agora, enquanto tudo está bem."
      ]
    },

    /* ============================== MICROSOFT ============================== */
    {
      id: "microsoft",
      nome: "E-mail Outlook e Hotmail",
      sigla: "M",
      cor: "#0f7b6c",
      resumo: "Contas @outlook.com, @hotmail.com e @live.com são contas Microsoft. Elas também dão acesso ao Windows, ao OneDrive, ao Teams pessoal e ao Xbox.",
      links: [
        { rotulo: "Redefinir senha", url: "https://account.live.com/password/reset" },
        { rotulo: "Formulário de recuperação", url: "https://account.live.com/acsr" },
        { rotulo: "Segurança da conta", url: "https://account.microsoft.com/security" },
        { rotulo: "Atividade de entrada", url: "https://account.live.com/activity" }
      ],
      cenarios: {
        acesso: {
          todos: [
            "Digite <b>account.microsoft.com/security</b> no navegador. No celular, use o navegador. Os aplicativos do Outlook não exibem todas as opções.",
            "Abra a <b>Atividade de entrada</b> (account.live.com/activity). Para cada acesso que não foi seu, use a opção de <b>proteger a conta</b> e anote data, hora e local.",
            "Troque a senha por uma nova, longa e exclusiva.",
            "Em <b>Opções de entrada</b> ou <b>Opções de segurança avançadas</b>, remova telefones, e-mails e aplicativos de verificação que não são seus.",
            "Se aparecer a opção de <b>sair de todos os dispositivos</b>, use-a. A troca de senha já derruba a maior parte das sessões.",
            "Abra <b>outlook.com</b> no navegador. Em <b>Configurações › Email</b>, revise <b>Regras</b> e apague as que você não criou. Revise também <b>Encaminhamento</b> e desative-o se não for seu. Invasores usam isso para copiar seus e-mails em silêncio.",
            "Ative a <b>verificação em duas etapas</b> e, se possível, uma <b>chave de acesso</b>."
          ]
        },
        perdi: {
          todos: [
            "Use um aparelho e uma rede onde você já entrava nessa conta.",
            "Acesse <b>account.live.com/password/reset</b>, informe o endereço e tente receber o código no telefone ou e-mail de segurança.",
            "Se o invasor trocou esses dados, escolha a opção de que você não tem acesso a eles. O sistema levará ao <b>formulário de recuperação</b> (account.live.com/acsr).",
            "Informe um <b>e-mail de contato diferente</b>, ao qual você tenha acesso. A resposta da Microsoft chegará ali.",
            "Preencha o máximo que puder: senhas antigas, nomes completos de contatos com quem trocou e-mails, assuntos de mensagens recentes, dados de cobrança e serviços usados (Xbox, OneDrive, Skype antigo). Quanto mais detalhes certos, maior a chance.",
            "Se for recusado, tente de novo com informações mais completas. A Microsoft limita a dois envios por dia.",
            "Ao recuperar, faça imediatamente os passos de “Ainda consigo entrar”."
          ]
        },
        roubo: {
          todos: [
            "De outro aparelho, troque a senha em <b>account.microsoft.com/security</b>.",
            "Remova o aparelho perdido em <b>account.microsoft.com/devices</b>.",
            "Peça à operadora o bloqueio do chip."
          ]
        }
      },
      atencao: [
        "O suporte da Microsoft não consegue redefinir a senha por telefone ou por chat. Para contas invadidas, o caminho oficial é o formulário de recuperação.",
        "Contas sem acesso por muito tempo podem ser encerradas. Entre periodicamente nas contas que ainda usa."
      ]
    },

    /* ============================== APPLE ============================== */
    {
      id: "apple",
      nome: "Conta Apple e iCloud",
      sigla: "A",
      cor: "#5b5f6b",
      resumo: "A antiga “ID Apple” hoje se chama Conta Apple. Ela controla o iCloud, as fotos, os backups, o e-mail @icloud.com e o recurso Buscar, que localiza e bloqueia o iPhone.",
      links: [
        { rotulo: "Redefinir senha (iForgot)", url: "https://iforgot.apple.com" },
        { rotulo: "Gerenciar Conta Apple", url: "https://account.apple.com" },
        { rotulo: "Buscar iPhone", url: "https://www.icloud.com/find" },
        { rotulo: "Suporte da Apple", url: "https://support.apple.com/pt-br" }
      ],
      cenarios: {
        acesso: {
          iphone: [
            "Abra <b>Ajustes</b> › toque no <b>seu nome</b> › <b>Iniciar Sessão e Segurança</b> › <b>Alterar Senha</b>.",
            "Na mesma tela, confira os <b>números de telefone confiáveis</b> e o e-mail. Remova o que não for seu.",
            "Volte para a tela do seu nome e role até a <b>lista de dispositivos</b>. Toque em qualquer aparelho que você não reconhece e escolha <b>Remover da Conta</b>.",
            "Em <b>Iniciar Sessão e Segurança › Recuperação da Conta</b>, adicione um <b>contato de recuperação</b> (alguém de confiança com aparelho Apple).",
            "Ative a <b>Proteção de Dispositivo Roubado</b> em <b>Ajustes › Face ID e Código</b>.",
            "Se usa o e-mail @icloud.com, revise as regras e o encaminhamento em <b>icloud.com/mail</b>, no computador."
          ],
          computador: [
            "No Mac: <b>Ajustes do Sistema</b> › seu nome › <b>Iniciar Sessão e Segurança</b> › <b>Alterar Senha</b>.",
            "Em qualquer computador: acesse <b>account.apple.com</b>, entre e abra <b>Iniciar Sessão e Segurança</b>.",
            "Revise telefones confiáveis e e-mails, e remova o que não for seu.",
            "Em <b>Dispositivos</b>, remova aparelhos desconhecidos.",
            "Em <b>icloud.com/mail</b>, abra a engrenagem › <b>Configurações</b> e revise <b>Regras</b> e <b>Encaminhamento</b>."
          ],
          android: [
            "Abra o navegador e acesse <b>account.apple.com</b>.",
            "Em <b>Iniciar Sessão e Segurança</b>, troque a senha e revise telefones e e-mails.",
            "Em <b>Dispositivos</b>, remova aparelhos que você não reconhece."
          ]
        },
        perdi: {
          todos: [
            "Se você tem outro aparelho Apple ainda conectado à conta (iPad, Mac), use-o: em <b>Ajustes</b> › seu nome › <b>Iniciar Sessão e Segurança</b> › <b>Alterar Senha</b>. É o caminho mais rápido.",
            "Se não tem, use o aparelho Apple de um familiar: no app <b>Suporte da Apple</b>, procure <b>Redefinir senha</b> e a opção de ajudar outra pessoa. Seus dados não ficam salvos no aparelho dele.",
            "Pelo computador ou por qualquer navegador, acesse <b>iforgot.apple.com</b> e informe o e-mail ou o telefone da conta.",
            "Se você tinha <b>contato de recuperação</b>, peça que ele gere o código no aparelho dele e informe esse código.",
            "Se você criou uma <b>chave de recuperação</b> (28 caracteres), tenha a chave e um telefone confiável em mãos. Com a chave ativada, a Apple não consegue fazer a recuperação comum por você.",
            "Se nada disso funcionar, o sistema oferece a <b>recuperação da conta</b>, com período de espera de alguns dias. Volte ao iforgot.apple.com para acompanhar o prazo e evite usar aparelhos ainda conectados à conta durante a espera.",
            "Ao recuperar, faça imediatamente os passos de “Ainda consigo entrar”."
          ]
        },
        roubo: {
          todos: [
            "De outro aparelho, acesse <b>icloud.com/find</b>, selecione o iPhone e ative o <b>Modo Perdido</b>. O aparelho fica bloqueado e mostra seu contato.",
            "Não remova o iPhone da conta enquanto quiser localizá-lo. A remoção desativa o Bloqueio de Ativação.",
            "Troque a senha da Conta Apple em <b>account.apple.com</b>.",
            "Peça à operadora o bloqueio do chip e anote o <b>IMEI</b> (está na caixa ou na nota fiscal) para o boletim de ocorrência."
          ]
        }
      },
      atencao: [
        "A Apple não liga para pedir códigos e não encurta o período de espera da recuperação. Quem prometer isso está mentindo.",
        "A chave de recuperação aumenta a segurança, mas, se você a perder junto com os aparelhos, a conta pode ficar inacessível para sempre. Guarde-a impressa em local seguro."
      ]
    },

    /* ============================== FACEBOOK ============================== */
    {
      id: "facebook",
      nome: "Facebook",
      sigla: "f",
      cor: "#3b5bdb",
      resumo: "No Facebook, o invasor costuma trocar o e-mail e o telefone, ativar a própria autenticação de dois fatores e usar seu perfil para vender produtos falsos ou pedir dinheiro. Desde dezembro de 2025, a Meta reúne a recuperação de Facebook e Instagram numa central de suporte única, com opção de selfie em vídeo.",
      links: [
        { rotulo: "Conta invadida (Facebook)", url: "https://www.facebook.com/hacked" },
        { rotulo: "Encontrar sua conta", url: "https://www.facebook.com/login/identify" },
        { rotulo: "Central de Contas", url: "https://accountscenter.facebook.com" },
        { rotulo: "Central de Ajuda", url: "https://www.facebook.com/help" }
      ],
      cenarios: {
        acesso: {
          computador: [
            "Clique na sua foto (canto superior direito) › <b>Configurações e privacidade</b> › <b>Configurações</b> › <b>Central de Contas</b>.",
            "Em <b>Senha e segurança › Alterar senha</b>, crie uma senha nova e marque a opção de <b>sair de outros dispositivos</b>.",
            "Em <b>Senha e segurança › Onde você está conectado</b>, selecione as sessões que não reconhece e clique em <b>Sair</b>.",
            "Em <b>Dados pessoais › Informações de contato</b>, remova e-mails e telefones que não são seus.",
            "Em <b>Senha e segurança › Autenticação de dois fatores</b>, confira se não há um método do invasor. Remova-o e cadastre o seu.",
            "Ative os <b>Alertas de login</b>.",
            "Revise publicações, anúncios, páginas e mensagens enviadas no período. Se você administra páginas ou contas comerciais, retire administradores estranhos."
          ],
          iphone: [
            "Toque em <b>Menu</b> (☰, canto inferior direito) › engrenagem <b>Configurações</b> › <b>Central de Contas</b>.",
            "<b>Senha e segurança › Alterar senha</b>: crie uma nova senha e marque a opção de sair de outros dispositivos.",
            "<b>Senha e segurança › Onde você está conectado</b>: encerre as sessões desconhecidas.",
            "<b>Dados pessoais › Informações de contato</b>: remova e-mails e telefones estranhos.",
            "<b>Autenticação de dois fatores</b>: remova métodos que não são seus e ative o seu.",
            "Ative os <b>Alertas de login</b>."
          ],
          android: [
            "Toque em <b>Menu</b> (☰, canto superior direito) › engrenagem <b>Configurações</b> › <b>Central de Contas</b>.",
            "<b>Senha e segurança › Alterar senha</b>: crie uma nova senha e marque a opção de sair de outros dispositivos.",
            "<b>Senha e segurança › Onde você está conectado</b>: encerre as sessões desconhecidas.",
            "<b>Dados pessoais › Informações de contato</b>: remova e-mails e telefones estranhos.",
            "<b>Autenticação de dois fatores</b>: remova métodos que não são seus e ative o seu.",
            "Ative os <b>Alertas de login</b>."
          ]
        },
        perdi: {
          todos: [
            "<b>Antes de tudo, abra seu e-mail.</b> Quando o e-mail da conta é trocado, o Facebook avisa o endereço antigo (remetente <b>security@facebookmail.com</b>). A mensagem traz um link para <b>proteger a conta</b> ou reverter a alteração. Use-o o quanto antes.",
            "Acesse <b>facebook.com/hacked</b> e indique que sua conta foi comprometida. Informe o e-mail ou o telefone <b>antigo</b>, que era seu.",
            "Se não encontrar a conta, tente <b>facebook.com/login/identify</b>, buscando por e-mail, telefone ou nome de usuário.",
            "Quando oferecido, faça a <b>selfie em vídeo</b>: o sistema compara o vídeo com fotos do seu perfil. Pode ser pedido também um documento com foto.",
            "Use, se possível, um aparelho e uma rede onde você já entrava no Facebook.",
            "Ao recuperar, faça imediatamente os passos de “Ainda consigo entrar”."
          ],
          iphone: [
            "No app, na tela de login, toque em <b>Esqueceu a senha?</b> e siga as opções. Se o código não chegar, procure a alternativa de que você não tem mais acesso àquele e-mail ou telefone. O app também dá acesso à central de suporte da Meta."
          ],
          android: [
            "No app, na tela de login, toque em <b>Esqueceu a senha?</b> e siga as opções. Se o código não chegar, procure a alternativa de que você não tem mais acesso àquele e-mail ou telefone. O app também dá acesso à central de suporte da Meta."
          ]
        },
        roubo: {
          todos: [
            "De outro aparelho, entre no Facebook e vá a <b>Central de Contas › Senha e segurança › Onde você está conectado</b>. Encerre a sessão do celular perdido.",
            "Troque a senha.",
            "Se não conseguir entrar, use <b>facebook.com/hacked</b>."
          ]
        }
      },
      atencao: [
        "A Meta não cobra para recuperar contas, não atende por WhatsApp e não manda mensagem direta oferecendo ajuda. Perfis, anúncios e comentários que prometem “recuperar sua conta” são golpe.",
        "Mensagens dizendo que sua página “violou direitos autorais” e será removida, com link para “recorrer”, são uma das armadilhas mais comuns para roubar contas."
      ]
    },

    /* ============================== INSTAGRAM ============================== */
    {
      id: "instagram",
      nome: "Instagram",
      sigla: "Ig",
      cor: "#c13584",
      resumo: "No Instagram, o invasor troca e-mail e telefone, ativa a própria autenticação de dois fatores e, muitas vezes, oferece falsos investimentos aos seus seguidores. A Meta mantém um caminho específico para contas invadidas e aceita selfie em vídeo como prova de identidade.",
      links: [
        { rotulo: "Conta invadida (Instagram)", url: "https://www.instagram.com/hacked" },
        { rotulo: "Central de Contas", url: "https://accountscenter.instagram.com" },
        { rotulo: "Central de Ajuda", url: "https://help.instagram.com" }
      ],
      cenarios: {
        acesso: {
          iphone: [
            "Vá ao seu <b>perfil</b> › menu <b>☰</b> (canto superior direito) › <b>Central de Contas</b>.",
            "<b>Senha e segurança › Alterar senha</b>: crie uma senha nova e exclusiva.",
            "<b>Senha e segurança › Onde você está conectado</b>: encerre as sessões que não reconhece.",
            "<b>Dados pessoais › Informações de contato</b>: remova e-mails e telefones estranhos.",
            "<b>Autenticação de dois fatores</b>: remova métodos do invasor e ative o seu.",
            "Revise posts, stories e mensagens enviadas. Se algo foi publicado em seu nome, apague e avise os seguidores."
          ],
          android: [
            "Vá ao seu <b>perfil</b> › menu <b>☰</b> (canto superior direito) › <b>Central de Contas</b>.",
            "<b>Senha e segurança › Alterar senha</b>: crie uma senha nova e exclusiva.",
            "<b>Senha e segurança › Onde você está conectado</b>: encerre as sessões que não reconhece.",
            "<b>Dados pessoais › Informações de contato</b>: remova e-mails e telefones estranhos.",
            "<b>Autenticação de dois fatores</b>: remova métodos do invasor e ative o seu.",
            "Revise posts, stories e mensagens enviadas."
          ],
          computador: [
            "Acesse <b>instagram.com</b> › <b>Mais</b> (☰, canto inferior esquerdo) › <b>Configurações</b> › <b>Central de Contas</b>.",
            "<b>Senha e segurança › Alterar senha</b>.",
            "<b>Onde você está conectado</b>: encerre sessões desconhecidas.",
            "<b>Dados pessoais › Informações de contato</b>: remova o que não for seu.",
            "<b>Autenticação de dois fatores</b>: ative a sua e remova a do invasor."
          ]
        },
        perdi: {
          todos: [
            "<b>Abra seu e-mail primeiro.</b> Quando o e-mail da conta é alterado, o Instagram envia ao endereço antigo uma mensagem de <b>security@mail.instagram.com</b> com a opção de <b>reverter a alteração</b> ou proteger a conta. Use-a imediatamente.",
            "Acesse <b>instagram.com/hacked</b> (funciona no celular e no computador) e escolha a opção de conta invadida.",
            "Informe o nome de usuário e o e-mail ou telefone antigo. O sistema enviará um código ou indicará outra forma de verificação.",
            "Se for oferecida a <b>selfie em vídeo</b>, faça em local iluminado, sem óculos escuros ou boné, virando o rosto conforme as instruções. Ela só funciona se a conta tiver fotos em que você aparece.",
            "Se for conta comercial, podem ser pedidos dados do negócio. Tenha-os à mão.",
            "Ao recuperar, faça imediatamente os passos de “Ainda consigo entrar”."
          ],
          iphone: [
            "No app, na tela de login, toque em <b>Esqueceu a senha?</b>, informe seu usuário e, se o código não chegar, procure a opção de <b>mais ajuda</b> ou de que você não consegue redefinir a senha."
          ],
          android: [
            "No app, na tela de login, toque em <b>Esqueceu a senha?</b>, informe seu usuário e, se o código não chegar, procure a opção de <b>mais ajuda</b> ou de que você não consegue redefinir a senha."
          ]
        },
        roubo: {
          todos: [
            "De outro aparelho, entre e vá a <b>Central de Contas › Senha e segurança › Onde você está conectado</b>. Encerre a sessão do celular perdido.",
            "Troque a senha.",
            "Se não conseguir entrar, use <b>instagram.com/hacked</b>."
          ]
        }
      },
      atencao: [
        "Ninguém do Instagram vai falar com você por mensagem direta, WhatsApp ou comentário. “Hackers do bem” e “recuperadores” que cobram por isso são golpistas, e às vezes os mesmos que invadiram a conta.",
        "Promessas de selo azul, de patrocínio ou de “verificação de conta” com link para fazer login são armadilhas frequentes."
      ]
    },

    /* ============================== WHATSAPP ============================== */
    {
      id: "whatsapp",
      nome: "WhatsApp",
      sigla: "W",
      cor: "#1a8a4a",
      resumo: "A conta do WhatsApp está presa ao número do chip. Não existe senha para redefinir: quem confirma o código de seis dígitos enviado por SMS passa a controlar a conta. A recuperação, portanto, depende sempre de você ter o chip com o seu número.",
      links: [
        { rotulo: "Central de Ajuda do WhatsApp", url: "https://faq.whatsapp.com" },
        { rotulo: "Contato com o suporte", url: "https://www.whatsapp.com/contact" },
        { rotulo: "Segurança no WhatsApp", url: "https://www.whatsapp.com/security" }
      ],
      cenarios: {
        acesso: {
          android: [
            "Toque nos <b>três pontinhos (⋮)</b> › <b>Dispositivos conectados</b>. Toque em cada sessão que não reconhece e escolha <b>Desconectar</b>.",
            "Vá a <b>⋮ › Configurações › Conta › Confirmação em duas etapas</b> e ative. Nas versões recentes, ela usa uma <b>senha</b> no lugar do antigo PIN de seis dígitos.",
            "Em <b>Configurações › Conta › Endereço de e-mail</b>, cadastre um e-mail. Ele permite redefinir a senha das duas etapas.",
            "Em <b>Configurações › Conta › Chaves de acesso</b>, crie uma <b>chave de acesso</b>. Ela protege a entrada com a biometria do próprio celular.",
            "Em <b>Configurações › Privacidade</b>, limite quem vê sua foto e seus dados a <b>Meus contatos</b>. Isso dificulta o golpe do falso parente."
          ],
          iphone: [
            "Abra a aba <b>Configurações</b> (em algumas versões, a aba com a sua foto) › <b>Dispositivos conectados</b>. Desconecte as sessões que não reconhece.",
            "Em <b>Configurações › Conta › Confirmação em duas etapas</b>, ative. Nas versões recentes, ela usa uma <b>senha</b> no lugar do antigo PIN.",
            "Em <b>Configurações › Conta › Endereço de e-mail</b>, cadastre um e-mail.",
            "Em <b>Configurações › Conta › Chaves de acesso</b>, crie uma chave de acesso.",
            "Em <b>Configurações › Privacidade</b>, limite foto e dados a <b>Meus contatos</b>."
          ],
          computador: [
            "O WhatsApp no computador (WhatsApp Web ou aplicativo) é apenas um <b>dispositivo conectado</b> ao celular. A segurança da conta se resolve sempre no celular.",
            "No celular, abra <b>Dispositivos conectados</b> e desconecte qualquer computador que não seja seu.",
            "No computador que você usa, saia do WhatsApp Web quando terminar, sobretudo em máquinas compartilhadas ou do trabalho."
          ]
        },
        perdi: {
          android: [
            "Confirme que o <b>chip com seu número</b> está no celular e recebendo SMS. Se o chip parou de funcionar de repente, ligue para a operadora: pode ter havido <b>troca indevida do chip</b>, golpe em que alguém transfere seu número para outro chip.",
            "Abra o WhatsApp (se preciso, reinstale pela <b>Google Play</b>) e informe seu número.",
            "Digite o <b>código de seis dígitos</b> recebido por SMS ou ligação. Neste momento, <b>quem estava usando sua conta é desconectado</b>.",
            "Se o app pedir uma senha (ou PIN) de confirmação em duas etapas que você não criou, o invasor a ativou. Toque em <b>Esqueceu?</b>. Se houver e-mail seu cadastrado, chegará um link de redefinição. Se não houver, será preciso <b>esperar 7 dias</b> para entrar sem ela. Mesmo assim, o invasor já perdeu o acesso.",
            "Se o código não chegar, espere o tempo indicado e peça uma ligação. Nunca peça a alguém que repasse um código.",
            "Ao entrar, faça imediatamente os passos de “Ainda consigo entrar” e avise seus contatos."
          ],
          iphone: [
            "Confirme que o <b>chip com seu número</b> está no iPhone e recebendo SMS. Se o chip parou de funcionar de repente, ligue para a operadora: pode ter havido <b>troca indevida do chip</b>.",
            "Abra o WhatsApp (se preciso, reinstale pela <b>App Store</b>) e informe seu número.",
            "Digite o <b>código de seis dígitos</b> recebido por SMS ou ligação. Neste momento, <b>quem estava usando sua conta é desconectado</b>.",
            "Se o app pedir uma senha (ou PIN) de confirmação em duas etapas que você não criou, toque em <b>Esqueceu?</b>. Com e-mail cadastrado, você recebe o link de redefinição. Sem ele, será preciso <b>esperar 7 dias</b>. O invasor, de todo modo, já foi desconectado.",
            "Se o código não chegar, espere o tempo indicado e peça uma ligação.",
            "Ao entrar, faça imediatamente os passos de “Ainda consigo entrar” e avise seus contatos."
          ],
          computador: [
            "<b>Não é possível recuperar o WhatsApp pelo computador.</b> A recuperação só acontece no celular, com o chip do seu número.",
            "Pelo computador, você pode escrever ao suporte em <b>whatsapp.com/contact</b>, informando o número no formato internacional (+55, DDD e número), e avisar seus contatos por outros canais.",
            "Assim que tiver o chip em mãos, siga os passos do iPhone ou do Android."
          ]
        },
        roubo: {
          todos: [
            "Ligue para a operadora e peça o <b>bloqueio do chip</b> e um <b>chip novo com o mesmo número</b>. Esse é o passo mais importante.",
            "Envie e-mail para <b>support@whatsapp.com</b> com o assunto <b>“Perdido/Roubado: Por favor, desative minha conta”</b> e, no corpo, seu número no formato internacional: +55 (DDD) número. A conta é desativada temporariamente. Se ela não for reativada em 30 dias, será excluída de vez, por isso providencie logo o chip novo.",
            "Com o chip novo em outro aparelho, entre no WhatsApp com seu número. Isso também reativa a conta.",
            "Bloqueie ou apague o aparelho: Android em <b>google.com/android/find</b>; iPhone em <b>icloud.com/find</b>, com o Modo Perdido.",
            "Cadastre o roubo no programa <b>Celular Seguro</b>, do Governo Federal, pelo app ou site gov.br, e registre o boletim de ocorrência com o <b>IMEI</b> do aparelho."
          ]
        }
      },
      atencao: [
        "O código de seis dígitos do WhatsApp é a chave da sua conta. Ninguém legítimo pede esse código: nem loja, nem banco, nem pesquisa, nem “suporte”.",
        "Se alguém em seu nome pedir dinheiro aos seus contatos, avise-os logo e peça que denunciem o número em <b>Mais opções › Denunciar</b> e que não façam nenhum Pix."
      ]
    }
  ],

  /* ============================== PRIMEIROS SOCORROS ============================== */
  primeirosSocorros: [
    { titulo: "Respire e use um aparelho confiável", texto: "Se suspeita que o celular ou o computador tem vírus, faça a recuperação em outro aparelho, de preferência seu ou de alguém de confiança. Senhas trocadas num aparelho contaminado podem ser roubadas de novo." },
    { titulo: "Comece pelo e-mail", texto: "O e-mail é a chave mestra: é por ele que se redefinem as senhas das redes sociais. Recupere e proteja primeiro o e-mail (Gmail, Outlook, iCloud) e só depois as demais contas." },
    { titulo: "Procure o alerta da plataforma", texto: "Quando alguém troca o e-mail, o telefone ou a senha, as plataformas costumam avisar o endereço antigo, com um link para desfazer a mudança. Verifique a caixa de entrada e o spam antes de qualquer outra coisa." },
    { titulo: "Avise seus contatos", texto: "Por outro canal (outra rede, status, ligação), informe que sua conta foi invadida e que ninguém deve fazer Pix nem enviar códigos em seu nome." },
    { titulo: "Guarde as provas", texto: "Antes de apagar qualquer coisa, tire prints dos alertas, das mensagens enviadas pelo invasor, dos perfis falsos e dos comprovantes de pagamento, com data e hora visíveis." },
    { titulo: "Se houve prejuízo, procure o banco já", texto: "Se alguém fez Pix por causa do golpe, a vítima deve acionar o próprio banco imediatamente e pedir a abertura do Mecanismo Especial de Devolução (MED)." },
    { titulo: "Registre a ocorrência", texto: "Faça o boletim de ocorrência, pela delegacia eletrônica do seu estado ou presencialmente. Ele documenta o fato e permite a investigação." }
  ],

  /* ============================== PREVENÇÃO ============================== */
  prevencao: [
    { titulo: "Uma senha diferente para cada conta", texto: "Senhas repetidas fazem uma invasão virar várias. Use frases longas e um gerenciador de senhas: o do Google, o app Senhas do iPhone ou outro de sua confiança." },
    { titulo: "Verificação em duas etapas em tudo", texto: "Prefira aplicativo autenticador ou chave de acesso no lugar do SMS. O SMS é melhor que nada, mas é vulnerável à troca indevida de chip." },
    { titulo: "Chaves de acesso (passkeys)", texto: "A chave de acesso substitui a senha pela biometria ou pelo bloqueio de tela do seu aparelho. Ela não funciona em sites falsos, o que neutraliza a maioria dos golpes de link. Google, Apple, Microsoft, WhatsApp e Meta já oferecem." },
    { titulo: "Dados de recuperação em dia", texto: "Mantenha telefone e e-mail de recuperação atualizados. No Google, cadastre contatos de recuperação. Na Apple, um contato de recuperação. No WhatsApp, um e-mail." },
    { titulo: "Códigos não se repassam", texto: "Nenhuma empresa séria pede o código que chegou por SMS ou e-mail. Se alguém pediu, é golpe, sem exceção." },
    { titulo: "Desconfie da urgência", texto: "“Sua conta será excluída em 24 horas”, “violação de direitos autorais”, “prêmio a resgatar”: a pressa é a ferramenta preferida do golpista. Entre sempre digitando o endereço oficial, nunca pelo link recebido." },
    { titulo: "Proteja o chip", texto: "Ative o PIN do chip nas configurações do celular e, se a operadora oferecer, uma senha para atendimento e troca de chip." },
    { titulo: "Revise de tempos em tempos", texto: "Uma vez por trimestre, confira os dispositivos conectados de cada conta e faça as verificações de segurança do Google e da Meta." }
  ],

  /* ============================== GOLPES ============================== */
  golpes: [
    { titulo: "Falso recuperador", texto: "Perfis, anúncios e comentários oferecem recuperar contas mediante pagamento. Recebem o dinheiro e somem, ou pedem seus dados e completam o roubo. A recuperação oficial é gratuita." },
    { titulo: "Falso suporte", texto: "Mensagens em nome da “Equipe Meta”, do “Suporte Google” ou da “Central WhatsApp” pedem códigos, senhas ou login num link. As plataformas não abordam usuários dessa forma." },
    { titulo: "Código por engano", texto: "“Te mandei um código sem querer, pode me repassar?” Esse código é o da sua conta. Repassá-lo entrega o seu WhatsApp ou o seu Instagram." },
    { titulo: "Falso parente ou amigo", texto: "Com sua foto e seu nome, o golpista escreve de outro número dizendo que trocou de celular e pede um Pix urgente. Combine com a família uma pergunta que só vocês sabem responder." },
    { titulo: "Link de violação ou de verificação", texto: "“Sua página será removida”, “confirme sua conta para ganhar o selo”: o link leva a uma página de login falsa, idêntica à verdadeira." },
    { titulo: "Investimento milagroso", texto: "Contas invadidas são usadas para divulgar lucros fáceis em criptomoedas ou “robôs de investimento”. Se um amigo passou a postar isso de repente, a conta dele provavelmente foi tomada." }
  ],

  /* ============================== DIREITOS E PROVAS ============================== */
  direitos: {
    provas: [
      "Faça prints que mostrem <b>data, hora e endereço da página</b> (no computador, deixe a barra de endereço visível).",
      "Guarde os <b>e-mails de alerta</b> das plataformas, sem apagá-los. Se possível, salve a mensagem original (no Gmail: ⋮ › <b>Fazer o download da mensagem</b>).",
      "Anote o <b>perfil ou número</b> usado pelo invasor, os links enviados e as <b>chaves Pix</b> informadas.",
      "Reúna os <b>comprovantes</b> de pagamentos feitos por você ou por seus contatos.",
      "Não apague conversas com o golpista. Elas são prova.",
      "Se o caso for grave, baixe uma cópia dos seus dados: <b>Google Takeout</b>, <b>Central de Contas › Suas informações e permissões › Baixar suas informações</b> (Meta) ou <b>Configurações › Conta › Solicitar dados da conta</b> (WhatsApp).",
      "Para dar força probatória adicional ao conteúdo on-line, é possível lavrar <b>ata notarial</b> em cartório (art. 384 do Código de Processo Civil)."
    ],
    textoJuridico: [
      "A invasão de uma conta não é mero contratempo tecnológico. Conforme as circunstâncias, ela pode configurar o crime de <b>invasão de dispositivo informático</b> (art. 154-A do Código Penal, com a pena elevada pela Lei 14.155/2021 para reclusão de 1 a 4 anos e multa). Quando a conta é usada para enganar os seus contatos e obter dinheiro, entra em cena a <b>fraude eletrônica</b> (art. 171, § 2º-A, do Código Penal, com pena de reclusão de 4 a 8 anos e multa). Se o invasor exige pagamento para devolver a conta, a conduta pode caracterizar <b>extorsão</b> (art. 158). Se ele cria perfil para se passar pela vítima, pode haver <b>falsa identidade</b> (art. 307). O enquadramento final cabe à autoridade policial e ao Ministério Público, à luz das provas.",
      "Um ponto prático costuma passar despercebido. A invasão de dispositivo informático e, em regra, o estelionato dependem de <b>representação</b> da vítima, isto é, da manifestação de vontade de que o autor seja processado (art. 154-B e art. 171, § 5º, do Código Penal). No estelionato, a lei dispensa a representação quando a vítima é a administração pública, criança ou adolescente, pessoa com deficiência mental, maior de 70 anos ou incapaz. O prazo para representar é de <b>seis meses</b>, contado do dia em que a vítima souber quem é o autor (art. 38 do Código de Processo Penal). Registrar a ocorrência cedo e manifestar o desejo de representar evita que o direito se perca.",
      "A rapidez também importa por outro motivo. O Marco Civil da Internet (Lei 12.965/2014, art. 15) obriga os provedores de aplicações a guardar os registros de acesso por <b>seis meses</b>. Esses registros (data, hora e endereço IP de cada acesso) são o fio que leva ao autor. A autoridade policial pode requerer que sejam preservados por prazo maior (art. 15, § 2º), e o fornecimento depende de ordem judicial (art. 22). Quanto antes o boletim for registrado, maior a chance de os dados ainda existirem.",
      "Pela Lei Geral de Proteção de Dados (Lei 13.709/2018, art. 18), você tem o direito de obter da plataforma a confirmação e o acesso aos dados pessoais que ela trata sobre você. As ferramentas de download de dados citadas acima são a forma mais simples de exercer esse direito.",
      "Se houve <b>Pix</b> por causa do golpe, quem pagou deve acionar o próprio banco imediatamente, pelo aplicativo ou pelos canais oficiais, e pedir a contestação pelo <b>Mecanismo Especial de Devolução (MED)</b>, criado pelo Banco Central. O prazo regulamentar é de até 80 dias, mas a chance de reaver o dinheiro cai a cada hora, porque os valores costumam ser repassados rapidamente para outras contas."
    ],
    ondeRegistrar: [
      "<b>Delegacia eletrônica do seu estado</b>: a maioria dos estados permite registrar on-line crimes praticados pela internet. Procure o site da Polícia Civil do seu estado.",
      "<b>Delegacia presencial</b>, de preferência a especializada em crimes cibernéticos, quando houver na sua cidade.",
      "<b>SaferNet Brasil</b> (safernet.org.br): orientação gratuita e canal de denúncia de crimes contra direitos humanos na internet.",
      "<b>Celular Seguro</b> (gov.br): bloqueio de aparelho, chip e contas bancárias em caso de roubo ou furto do celular.",
      "<b>Registrato</b> (Banco Central, pelo gov.br): permite conferir se abriram contas, chaves Pix ou empréstimos em seu nome."
    ]
  },

  /* ============================== GLOSSÁRIO ============================== */
  glossario: [
    { termo: "Verificação em duas etapas", def: "Também chamada de autenticação de dois fatores. Além da senha, a entrada exige uma segunda prova, como um código no celular, um aplicativo autenticador ou uma chave de acesso. Quem descobre só a senha não consegue entrar." },
    { termo: "Chave de acesso (passkey)", def: "Forma de entrar sem digitar senha: o próprio aparelho confirma sua identidade pela biometria ou pelo bloqueio de tela. Ela fica vinculada ao endereço verdadeiro do serviço e por isso não funciona em sites falsos." },
    { termo: "Sessão", def: "Cada aparelho ou navegador em que a conta está aberta. Encerrar a sessão do invasor é tão importante quanto trocar a senha." },
    { termo: "Dispositivo conectado", def: "Aparelho extra ligado à mesma conta, como o WhatsApp Web no computador. Golpistas às vezes conectam um aparelho próprio e leem suas conversas em silêncio." },
    { termo: "Troca indevida de chip", def: "Golpe em que o criminoso consegue transferir o seu número para um chip dele, geralmente enganando a operadora. A partir daí, recebe seus códigos por SMS. Se o seu chip ficar “sem serviço” de repente, ligue para a operadora." },
    { termo: "Página falsa (phishing)", def: "Site ou mensagem que imita uma empresa conhecida para fazer você digitar senha ou código. O endereço costuma ter pequenas diferenças em relação ao verdadeiro." },
    { termo: "IMEI", def: "Número de identificação do aparelho celular, impresso na caixa e na nota fiscal. No próprio celular, aparece ao digitar *#06#. Serve para bloquear o aparelho e registrar o boletim de ocorrência." },
    { termo: "MED", def: "Mecanismo Especial de Devolução do Pix, criado pelo Banco Central. Permite que o banco bloqueie e devolva valores enviados em golpes, quando ainda houver saldo na conta de destino. Desde fevereiro de 2026, na versão chamada MED 2.0, o rastreamento alcança também as contas para onde o dinheiro foi repassado." },
    { termo: "Botão de contestação do Pix", def: "Função que todo banco é obrigado a oferecer no aplicativo, desde outubro de 2025, para a vítima contestar um Pix feito por golpe, fraude ou coerção. Ela aciona o MED sem precisar de atendimento telefônico." },
    { termo: "Registrato", def: "Serviço gratuito do Banco Central, acessado com a conta gov.br, que mostra contas, chaves Pix e empréstimos registrados no seu CPF. Ajuda a descobrir fraudes feitas em seu nome." },
    { termo: "BC Protege+", def: "Serviço gratuito do Banco Central, no Meu BC, que impede bancos de abrir contas no seu CPF enquanto estiver ativado. Pode ser desligado quando você mesmo quiser abrir uma conta." },
    { termo: "Acesso remoto", def: "Recurso de alguns aplicativos que permite controlar um celular ou computador a distância. É usado em suporte técnico legítimo, mas golpistas convencem a vítima a instalá-lo para fazer transferências no aparelho dela." },
    { termo: "Representação", def: "Manifestação da vítima de que deseja ver o autor processado. Em crimes como a invasão de dispositivo informático e, em regra, o estelionato, sem ela o processo não avança. O prazo é de seis meses a partir de quando se sabe quem é o autor." },
    { termo: "Registros de acesso", def: "Dados que as plataformas guardam sobre cada acesso: data, hora e endereço IP. São a principal pista para identificar o invasor e, por lei, ficam guardados por seis meses." }
  ],

  /* ============================== PERGUNTAS FREQUENTES ============================== */
  faq: [
    { p: "Existe telefone de atendimento para recuperar contas?", r: "Para contas pessoais gratuitas, Google, Meta (Facebook e Instagram) e WhatsApp não oferecem atendimento telefônico de recuperação. A Microsoft encaminha os casos de invasão ao formulário de recuperação. A Apple tem suporte, mas não encurta os prazos de segurança. Qualquer número “de suporte” encontrado em anúncio, comentário ou PDF na internet deve ser tratado como golpe." },
    { p: "Quanto tempo demora?", r: "Quando você usa o link de reversão enviado ao e-mail antigo, a recuperação pode levar minutos. Pelos formulários, varia de algumas horas a vários dias. No WhatsApp, se o invasor criou a senha de duas etapas e você não tem e-mail cadastrado, a espera é de 7 dias. Na Apple, a recuperação da conta tem período de espera informado no próprio site." },
    { p: "Paguei alguém para recuperar minha conta e não deu certo. E agora?", r: "Você provavelmente foi vítima de um segundo golpe. Guarde as conversas e os comprovantes, acione seu banco (no caso de Pix, peça o MED) e inclua esse fato no boletim de ocorrência." },
    { p: "Recuperei a conta, mas o invasor voltou. Por quê?", r: "As causas mais comuns são: vírus no aparelho onde você trocou a senha; e-mail ainda comprometido; encaminhamento ou regra esquecidos no e-mail; sessões não encerradas; ou um método de dois fatores do invasor que não foi removido. Refaça os passos de “Ainda consigo entrar” em um aparelho limpo." },
    { p: "Meu perfil foi desativado por algo que o invasor postou.", r: "No Facebook e no Instagram, ao tentar entrar, a plataforma costuma oferecer a opção de discordar da decisão. Explique que a conta foi invadida e anexe o boletim de ocorrência, se o formulário permitir." },
    { p: "O site serve só para contas invadidas?", r: "Não. Além dos roteiros de recuperação de contas, a seção Outros golpes e crimes digitais orienta quem fez um Pix por golpe ou por engano, teve dinheiro retirado da conta, teve o celular controlado a distância ou roubado, comprou em site falso, teve contas abertas no seu nome, é vítima de perfil falso, de chantagem com imagens íntimas, de ameaça ou perseguição, caiu em falso investimento ou teve dados vazados." },
    { p: "Posso processar o invasor?", r: "Sim. O primeiro passo é registrar a ocorrência e manifestar o desejo de representar contra o autor, quando a lei exigir. A investigação depende dos registros guardados pelas plataformas, por isso a pressa faz diferença." }
  ]
};
