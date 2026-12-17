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
      itens: ['Figurinhas de foto e vídeo', 'Música e vídeo por link ou nome', 'Jogos e brincadeiras', 'Economia Gold com ranking'],
    },
    {
      nome: 'Completo',
      para: 'Para quem cuida de grupo',
      preco: '',
      periodo: 'por mês',
      destaque: true,
      itens: ['Tudo do Básico', 'Antilink, antispam e antipalavrão', 'Boas-vindas e advertências', 'Grupo abre e fecha no horário', 'Inteligência artificial no chat'],
    },
    {
      nome: 'Personalizado',
      para: 'Para ter um bot com a sua cara',
      preco: '',
      periodo: 'por mês',
      itens: ['Tudo do Completo', 'Nome do bot do seu jeito', 'Foto própria no menu', 'Símbolo dos comandos à sua escolha'],
    },
  ],
};
