import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  deffaultColorPoint = '#DFAF67';

  listScrollItems = [
    {
      title: 'Ambiente atualizado constantemente',
      description:
        'Com o mercado quente, aprenda todas estratégias e táticas necessárias para transformar o TikTok em uma máquina de fazer dinheiro.',
      image: '../../../assets/uodate.PNG',
      icon: 'update',
    },
    {
      title: 'Comunidade forte',
      description: 'Interja com pessoas que são referencia no que fazem!',
      image:
        '../../../assets/jovens-adultos-em-boate-desfrutando-de-festa-de-luxo-gerada-por-ia.jpg',
      icon: 'groups',
    },
    {
      title: 'RA 1000',
      description: 'Temos uma boa reputação no reclame aqui!',
      image: '../../../assets/safe.PNG',
      icon: 'hotel_class',
    },
  ];

  listLearnItems = [
    {
      icon: 'public',
      title: 'TikTok',
      description:
        'Crie uma verdadeira renda com TikTok usando pouco tempo do dia a dia.',
      image: '../../../assets/learn/renderizacao-de-icones-de-midia-social.jpg',
      isBonus: false,
    },
    {
      icon: 'search',
      title: 'Nicho',
      description:
        'Encontrando melhores nichos que estão em alta no mercado atual.',
      image: '../../../assets/learn/homem-fazendo-compras-com-laptop.jpg',
      isBonus: false,
    },
    {
      icon: 'table_chart',
      title: 'Conteúdo de Qualidade',
      description:
        'Aprenda a produzir conteúdos relevantes e atrativos para engajar seu público online.',
      image:
        '../../../assets/learn/conceito-de-marketing-de-midia-social-para-marketing-com-aplicativos.jpg',
      isBonus: false,
    },
    {
      icon: 'smart_toy',
      title: 'IA',
      description: 'Crie conteúdos virais com Inteligência Artificial.',
      image:
        '../../../assets/learn/pessoa-que-usa-a-ferramenta-ai-no-trabalho.jpg',
      isBonus: false,
    },
    {
      icon: 'peoples',
      title: 'Público',
      description: 'Estratégias para aumentar o engajamento dos seus vídeos.',
      image:
        '../../../assets/learn/linda-garota-trabalhando-no-computador-perto-da-piscina.jpg',
      isBonus: false,
    },
    {
      icon: 'copyright',
      title: 'Copywriting',
      description:
        'Domine a arte da Copy e tenha uma grande conquista de clientes em sua lista.',
      image:
        '../../../assets/learn/lupa-sobre-a-definicao-de-direitos-autorais_488220-21853.jpg',
      isBonus: true,
    },
    {
      icon: 'monetization_on',
      title: 'Conversão',
      description:
        'Montar um plano de conversão é essencial para vender seus produtos diariamente no TikTok.',
      image:
        '../../../assets/learn/vista-do-aperto-de-mao-profissional-entre-empresarios.jpg',
      isBonus: true,
    },
    {
      icon: 'work',
      title: 'Anúncio',
      description: 'Como montar anúncio que atinja seu publico alvo.',
      image:
        '../../../assets/learn/dois-jovens-empresario-tendo-uma-reuniao-bem-sucedida-no-restaurante.jpg',
      isBonus: true,
    },
    {
      icon: 'psychology',
      title: 'Mindset Milionário',
      description:
        'Desenvolva a mentalidade necessária para alcançar a riqueza.',
      image:
        '../../../assets/learn/representacao-do-cerebro-ou-intelecto-humano.jpg',
      isBonus: true,
    },
  ];

  resultsPeople = [
    {
      image: '../../../assets/results/1.PNG',
    },
    {
      image: '../../../assets/results/2.PNG',
    },
    {
      image: '../../../assets/results/3.PNG',
    },
    {
      image: '../../../assets/results/4.PNG',
    },
  ];

  commonQuestions = [
    {
      question: 'Por onde terei acesso ao curso?',
      reply:
        'Os dados de acesso ao curso são enviados para seu e-mail logo após a confirmação de pagamento. Normalmente em alguns minutos.',
    },
    {
      question: 'Quanto tempo dura o curso?',
      reply:
        'O curso possui acesso ilimitado, uma vez que você entra dentro da fraternidade, você será parceiro pelo resto de sua vida. Inclusive você recebrá todas as atualizações (vídeos novos semanalmente). E tudo isso por um investimento que você recupera com duas vendinhas no máximo, que inclusive eu te ensino a fazer!',
    },
    {
      question: 'Por onde vou poder acessar o curso?',
      reply:
        'Você pode acessar o curso de qualquer computador, notebook, tablet ou celular.',
    },
    {
      question: 'Quais são as formas de pagamento?',
      reply: 'Cartão de crédito em até 5x, ou PIX.',
    },
    {
      question: 'O curso é ministrado em vídeo aulas?',
      reply:
        'Sim, o curso é 100% ministrado em vídeo aulas passo a passo, tela por tela, que te guiarão durante todo o processo de vendas, mesmo que você não tenha nenhuma experiência com o digital.',
    },
  ];
}
