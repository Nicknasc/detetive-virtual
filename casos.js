// Cada objeto guarda os dados e o gabarito de um caso.
const casos = [
  {
    titulo: "A encomenda retida",
    canal: "SMS",
    remetente: "Número desconhecido",
    texto: "Sua encomenda foi retida. Pague a taxa de R$ 4,90 pelo endereço entrega.exemplo.invalid em até 30 minutos para liberar o pacote.",
    pista: "Repare em como a mensagem tenta fazer você tomar uma decisão em poucos minutos.",
    suspeita: true,
    explicacao: "O número desconhecido pede um pagamento inesperado e usa um prazo curto para pressionar você. Consulte o rastreio pelo site ou aplicativo oficial da transportadora."
  },
  {
    titulo: "O aviso da professora",
    canal: "Ambiente da escola",
    remetente: "Professora de Matemática",
    texto: "Você entrou no ambiente da escola pelo atalho que usa todas as semanas. Na sua turma de Matemática, a professora publicou: “A atividade que combinamos em sala já está na aba Tarefas.”",
    pista: "Pense em como você chegou ao aviso e se ele combina com algo que já aconteceu em sala.",
    suspeita: false,
    explicacao: "O aviso aparece dentro da turma, no ambiente que você já acessa, e confirma uma atividade combinada em sala."
  },
  {
    titulo: "O novo número",
    canal: "WhatsApp",
    remetente: "Contato novo com foto de um familiar",
    texto: "Oi! Troquei de número e preciso fazer um Pix agora. Você consegue me adiantar o valor? Depois eu te explico.",
    pista: "Que outro meio você já tem para confirmar com a pessoa se o número mudou?",
    suspeita: true,
    explicacao: "Uma foto de perfil pode ser copiada. Antes de transferir, ligue para o número que você já tem salvo e confirme o pedido com a pessoa."
  },
  {
    titulo: "A segunda via",
    canal: "Aplicativo da operadora",
    remetente: "Área de faturas",
    texto: "Você abriu o aplicativo que já usa para acompanhar o plano. Na área de faturas, aparece a segunda via da conta que você solicitou, com o mesmo mês e valor da conta anterior à solicitação.",
    pista: "Observe quem iniciou a consulta e compare os dados com o que você já conhece.",
    suspeita: false,
    explicacao: "Você iniciou a consulta pelo aplicativo habitual. O documento aparece na área de faturas e corresponde ao pedido que você fez."
  },
  {
    titulo: "O código de seis dígitos",
    canal: "WhatsApp",
    remetente: "Perfil que se apresenta como suporte",
    texto: "Detectamos um acesso estranho à sua conta. Para bloquear a tentativa, mande aqui o código de seis dígitos que você acabou de receber por SMS.",
    pista: "Pense para que serve um código enviado ao seu celular e por que outra pessoa poderia pedi-lo.",
    suspeita: true,
    explicacao: "O código pode autorizar a entrada na sua conta. Guarde-o para você e procure ajuda pelos canais oficiais do serviço."
  },
  {
    titulo: "O prêmio do sorteio",
    canal: "Rede social",
    remetente: "Perfil recém-criado imitando uma loja",
    texto: "Parabéns, você ganhou nosso sorteio! Deposite uma taxa de envio até o meio-dia para receber o prêmio. Você não lembra de ter participado.",
    pista: "Compare o que o perfil promete com o que você lembra de ter feito e com o que ele pede em troca.",
    suspeita: true,
    explicacao: "Um perfil que imita uma loja, um prêmio inesperado e uma taxa antecipada são sinais de alerta. Confira se existe uma promoção no perfil oficial."
  }
];
