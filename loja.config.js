// ===== DADOS DA LOJA: é só mexer aqui e reiniciar o servidor =====
export default {
  nome: 'Loja de Bots',

  // WhatsApp que recebe os pedidos: só números, com 55 + DDD. Ex.: '5511900000000'
  // Vazio = os botões avisam que os pedidos ainda não abriram.
  whatsapp: '',

  // preco: texto livre, ex.: 'R$ 20'. Vazio = aparece "Sob consulta".
  planos: [
    {
      nome: 'Básico',
      para: 'Para o grupo dos amigos',
      preco: '',
      periodo: 'por mês',
      itens: ['Figurinhas de foto e vídeo', 'Música e vídeo por link ou nome', 'Jogos, brincadeiras e moedas', 'Menu organizado'],
    },
    {
      nome: 'Completo',
      para: 'Para quem cuida de grupo',
      preco: '',
      periodo: 'por mês',
      destaque: true,
      itens: ['Tudo do Básico', 'Antilink, antiflood e antipalavrão', 'Boas-vindas e advertências', 'Figurinha com som e efeitos de voz', 'Inteligência artificial no chat'],
    },
    {
      nome: 'Personalizado',
      para: 'Para ter um bot com a sua cara',
      preco: '',
      periodo: 'por mês',
      itens: ['Tudo do Completo', 'Nome e foto do seu jeito', 'Imagem própria no menu', 'Comandos feitos a pedido'],
    },
  ],
};
