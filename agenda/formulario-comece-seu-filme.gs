/**
 * Preenche o formulário "Comece seu filme com o Affresco" no Google Forms
 * e liga as respostas à planilha (os dois já existem no seu Drive).
 *
 * Como usar:
 * 1. Abra script.google.com (logada na conta Google do Affresco) e clique em "Novo projeto".
 * 2. Apague o que estiver no editor, cole este arquivo inteiro e salve (Ctrl+S).
 * 3. No alto, escolha a função "criarFormulario" e clique em "Executar".
 * 4. Autorize o acesso quando o Google pedir (é a sua própria conta criando o formulário).
 * 5. Abra "Registro de execução": lá aparecem os links do formulário, da edição e da planilha.
 */
// Formulário e planilha já criados pelo Claude no seu Drive (14/12/2026).
var ID_FORMULARIO = '1m53NBarVOgUx266xwzaVuhQXbbVMKvLtZevSocuR8n4';
var ID_PLANILHA = '1dWanJkEWEoe_5z31xxyOCmF0Dd9H6p39Nf-NFjBd2a0';

function criarFormulario() {
  var form = FormApp.openById(ID_FORMULARIO);
  if (form.getItems().length > 0) {
    throw new Error('O formulário já tem perguntas. Ele já foi preenchido: não precisa rodar de novo.');
  }
  form.setTitle('Comece seu filme com o Affresco');

  form.setDescription(
    'Que bom ter você aqui! Conte a sua história e eu preparo uma proposta sob medida.\n\n' +
    'Eu faço o sketch e a direção. A IA faz a animação.\n\n' +
    'A IA move. A gente comove.'
  );
  form.setConfirmationMessage(
    'Obrigada! Respondo em até 2 dias úteis com uma proposta ou um convite para uma conversa de 20 minutos.'
  );
  form.setProgressBar(false);
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);

  // 1. Nome
  form.addTextItem().setTitle('Nome').setRequired(true);

  // 2. E-mail
  form.addTextItem()
    .setTitle('E-mail')
    .setRequired(true)
    .setValidation(FormApp.createTextValidation()
      .requireTextIsEmail()
      .setHelpText('Digite um e-mail válido.')
      .build());

  // 3. WhatsApp
  form.addTextItem()
    .setTitle('WhatsApp')
    .setHelpText('Com DDD, por exemplo (11) 91234-5678')
    .setRequired(true);

  // 4. Para quem é o filme?
  form.addMultipleChoiceItem()
    .setTitle('Para quem é o filme?')
    .setChoiceValues([
      'Para mim ou minha família',
      'Para dar de presente',
      'Para minha empresa ou marca',
      'Para igreja, escola ou projeto'
    ])
    .showOtherOption(true)
    .setRequired(true);

  // 5. Empresa ou marca (opcional)
  form.addTextItem()
    .setTitle('Empresa ou marca e @ / site')
    .setHelpText('Opcional')
    .setRequired(false);

  // 6. Como conheceu
  form.addMultipleChoiceItem()
    .setTitle('Como você conheceu o Affresco?')
    .setChoiceValues(['Perfil da Bia', 'Perfil do estúdio', 'Indicação', 'Google'])
    .showOtherOption(true);

  // 7. O que quer criar
  form.addMultipleChoiceItem()
    .setTitle('O que você quer criar?')
    .setChoiceValues([
      'Filme para presentear ou homenagear (aniversário, casamento, memória da família)',
      'Logo animado ou vinheta',
      'Reel animado (15–30 s)',
      'Filme de marca (30–60 s)',
      'Mascote',
      'Clipe musical',
      'Episódio patrocinado na Sexta da Bia',
      'Plano mensal de reels'
    ])
    .showOtherOption(true);

  // 8. Ocasião ou objetivo
  form.addMultipleChoiceItem()
    .setTitle('Qual é a ocasião ou o objetivo?')
    .setChoiceValues([
      'Data especial (aniversário, casamento, Natal)',
      'Homenagem',
      'Lançamento',
      'Vender mais',
      'Fortalecer a marca',
      'Vídeo institucional'
    ])
    .showOtherOption(true);

  // 9. História
  form.addParagraphTextItem()
    .setTitle('Conte sua história em poucas linhas. O que quem assistir deve sentir?')
    .setRequired(true);

  // 10. Pessoas reais
  form.addMultipleChoiceItem()
    .setTitle('O filme retrata pessoas reais?')
    .setChoiceValues([
      'Sim (vou pedir fotos de referência e a autorização delas)',
      'Não'
    ]);

  // 11. Fase do projeto
  form.addMultipleChoiceItem()
    .setTitle('Em que fase está o projeto?')
    .setChoiceValues([
      'Só uma ideia',
      'Já tenho roteiro ou referências',
      'Pronto para produzir'
    ]);

  // 12. Identidade visual
  form.addMultipleChoiceItem()
    .setTitle('Você já tem identidade visual, mascote ou referências?')
    .setHelpText('Se sim, pode colar o link no último campo do formulário.')
    .setChoiceValues(['Sim', 'Não', 'Em criação']);

  // 13. Onde será usado (várias respostas)
  form.addCheckboxItem()
    .setTitle('Onde o vídeo será usado?')
    .setHelpText('Pode marcar mais de uma. Isso define os direitos de uso.')
    .setChoiceValues([
      'Uso pessoal (família, festa, presente)',
      'Redes sociais (orgânico)',
      'Anúncios pagos',
      'TV ou cinema',
      'Eventos',
      'Site'
    ])
    .showOtherOption(true);

  // 14. Formatos de tela (várias respostas)
  form.addCheckboxItem()
    .setTitle('Formatos de tela')
    .setChoiceValues(['Vertical 9:16', 'Quadrado 1:1', 'Horizontal 16:9']);

  // 15. Duração
  form.addTextItem().setTitle('Duração aproximada');

  // 16. Prazo
  form.addTextItem().setTitle('Prazo ou data importante');

  // 17. Música
  form.addMultipleChoiceItem()
    .setTitle('Música')
    .setChoiceValues([
      'Já tenho a música',
      'Quero trilha licenciada',
      'Quero música original composta (adicional)'
    ]);

  // 18. Investimento
  form.addMultipleChoiceItem()
    .setTitle('Faixa de investimento')
    .setChoiceValues([
      'Até R$ 1.000',
      'R$ 1.000–2.500',
      'R$ 2.500–5.000',
      'R$ 5.000–10.000',
      'Acima de R$ 10.000'
    ]);

  // 19. Algo mais
  form.addParagraphTextItem()
    .setTitle('Algo mais que eu deva saber?')
    .setHelpText('Opcional')
    .setRequired(false);

  // Planilha de respostas
  var planilha = SpreadsheetApp.openById(ID_PLANILHA);
  form.setDestination(FormApp.DestinationType.SPREADSHEET, planilha.getId());

  Logger.log('Link para os clientes: ' + form.shortenFormUrl(form.getPublishedUrl()));
  Logger.log('Link para editar: ' + form.getEditUrl());
  Logger.log('Planilha de respostas: ' + planilha.getUrl());
}
