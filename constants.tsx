
import React from 'react';
import type { Act } from './types';
import { Indicator } from './types';
import { CameraIcon, DollarIcon, BriefcaseIcon, UserMinusIcon, BuildingIcon, WalletIcon } from './components/icons';

export const MAX_INDICATOR_VALUE = 100;
export const MIN_INDICATOR_VALUE = 0;

export const INITIAL_GAME_STATE = {
    [Indicator.RelevanciaDeMercado]: 50,
    [Indicator.SaudeFinanceira]: 70,
    [Indicator.PressaoDoBoard]: 20,
    [Indicator.RiscoDeDemissao]: 10,
    [Indicator.EstabilidadeDaEmpresa]: 60,
    [Indicator.Orcamento]: 33,
};

export const INDICATOR_DETAILS: { [key in Indicator]: { icon: React.ReactNode; color: string; } } = {
    [Indicator.RelevanciaDeMercado]: { icon: <CameraIcon />, color: 'bg-sky-400' },
    [Indicator.SaudeFinanceira]: { icon: <DollarIcon />, color: 'bg-green-400' },
    [Indicator.PressaoDoBoard]: { icon: <BriefcaseIcon />, color: 'bg-yellow-400' },
    [Indicator.RiscoDeDemissao]: { icon: <UserMinusIcon />, color: 'bg-red-400' },
    [Indicator.EstabilidadeDaEmpresa]: { icon: <BuildingIcon />, color: 'bg-indigo-400' },
    [Indicator.Orcamento]: { icon: <WalletIcon />, color: 'bg-teal-400' },
};


const ACT_ONE_DATA: Act = [
    {
        id: 1,
        year: 1981,
        context: "A Kodak domina 90% do mercado de filmes nos EUA. Internamente, a tecnologia digital é vista mais como um brinquedo de ficção científica do que uma ameaça real. Os lucros do filme são astronômicos.",
        event: 'Chegada das câmeras digitais experimentais da Sony e Canon.',
        decisions: [
            { text: 'Ignorar a tecnologia e manter o foco em filmes.', cost: { min: 0, max: 0 }, impacts: [{ indicator: Indicator.PressaoDoBoard, change: 35 }, { indicator: Indicator.RelevanciaDeMercado, change: -15 }, { indicator: Indicator.RiscoDeDemissao, change: 50 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: -10 }] },
            { text: 'Investir discretamente em pesquisa digital.', cost: { min: 1, max: 3 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 5 }, { indicator: Indicator.SaudeFinanceira, change: -3 }, { indicator: Indicator.PressaoDoBoard, change: 10 }, { indicator: Indicator.RiscoDeDemissao, change: 15 }] },
            { text: 'Lançar iniciativa pública de P&D em imagem digital.', cost: { min: 3, max: 6 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 10 }, { indicator: Indicator.PressaoDoBoard, change: 20 }, { indicator: Indicator.SaudeFinanceira, change: -6 }, { indicator: Indicator.RiscoDeDemissao, change: 35 }] },
        ],
    },
    {
        id: 2,
        year: 1984,
        context: "A divisão de filmes continua sendo a joia da coroa, com margens de lucro altíssimas. A pressão para manter esses resultados cresce, e o marketing consome uma fatia cada vez maior do orçamento.",
        event: 'Jogos Olímpicos de Los Angeles. Sony promove câmera digital.',
        decisions: [
            { text: 'Ignorar e investir mais em marketing de filmes.', cost: { min: 2, max: 4 }, impacts: [{ indicator: Indicator.SaudeFinanceira, change: 5 }, { indicator: Indicator.RelevanciaDeMercado, change: -20 }, { indicator: Indicator.PressaoDoBoard, change: 40 }, { indicator: Indicator.RiscoDeDemissao, change: 60 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: -15 }] },
            { text: 'Firmar parceria com universidades em IA e imagem digital.', cost: { min: 1, max: 2 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 10 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: 5 }, { indicator: Indicator.RiscoDeDemissao, change: 20 }, { indicator: Indicator.PressaoDoBoard, change: 5 }] },
            { text: 'Adquirir startup emergente de sensores digitais.', cost: { min: 4, max: 8 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 15 }, { indicator: Indicator.SaudeFinanceira, change: -10 }, { indicator: Indicator.PressaoDoBoard, change: 30 }, { indicator: Indicator.RiscoDeDemissao, change: 80 }] },
        ],
    },
    {
        id: 3,
        year: 1987,
        context: "Uma cultura de arrogância se instalou. Relatórios internos sobre má conduta são frequentemente ignorados pela alta administração para 'não balançar o barco'. A moral dos funcionários de baixo escalão começa a cair.",
        event: 'Crise ética: denúncias de corrupção interna e assédio moral.',
        decisions: [
            { text: 'Encobrir os escândalos para proteger a imagem.', cost: { min: 0, max: 0 }, impacts: [{ indicator: Indicator.EstabilidadeDaEmpresa, change: -30 }, { indicator: Indicator.PressaoDoBoard, change: 50 }, { indicator: Indicator.RiscoDeDemissao, change: 90 }] },
            { text: 'Lançar programa interno de ética e compliance.', cost: { min: 1, max: 2 }, impacts: [{ indicator: Indicator.EstabilidadeDaEmpresa, change: 10 }, { indicator: Indicator.RelevanciaDeMercado, change: 5 }, { indicator: Indicator.PressaoDoBoard, change: -5 }, { indicator: Indicator.RiscoDeDemissao, change: 10 }] },
            { text: 'Demitir os executivos e reformular a liderança.', cost: { min: 5, max: 10 }, impacts: [{ indicator: Indicator.SaudeFinanceira, change: -15 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: -10 }, { indicator: Indicator.PressaoDoBoard, change: 35 }, { indicator: Indicator.RiscoDeDemissao, change: 45 }] },
        ],
    },
    {
        id: 4,
        year: 1989,
        context: "Com o mercado americano de fotografia atingindo a saturação, a diretoria busca novas fronteiras para manter o crescimento. A Europa Oriental parece uma aposta promissora, mas arriscada.",
        event: 'Queda do Muro de Berlim e reabertura de novos mercados.',
        decisions: [
            { text: 'Investir em expansão no Leste Europeu.', cost: { min: 8, max: 15 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 15 }, { indicator: Indicator.SaudeFinanceira, change: -12 }, { indicator: Indicator.RiscoDeDemissao, change: 85 }, { indicator: Indicator.PressaoDoBoard, change: 30 }] },
            { text: 'Realocar verba para proteger liderança nos EUA.', cost: { min: 4, max: 8 }, impacts: [{ indicator: Indicator.EstabilidadeDaEmpresa, change: 5 }, { indicator: Indicator.RelevanciaDeMercado, change: -10 }, { indicator: Indicator.PressaoDoBoard, change: 15 }, { indicator: Indicator.RiscoDeDemissao, change: 10 }] },
            { text: 'Focar apenas na Ásia emergente.', cost: { min: 2, max: 4 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 5 }, { indicator: Indicator.RiscoDeDemissao, change: 55 }, { indicator: Indicator.PressaoDoBoard, change: 20 }] },
        ],
    },
    {
        id: 5,
        year: 1991,
        context: "Os poucos engenheiros trabalhando em projetos digitais se queixam de orçamentos apertados e da falta de interesse da liderança, que os vê como uma distração do lucrativo negócio de filmes.",
        event: 'Lançamento da primeira câmera digital comercial pela Dycam.',
        decisions: [
            { text: 'Minimizar e seguir com filmes fotográficos.', cost: { min: 0, max: 0 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: -25 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: -15 }, { indicator: Indicator.PressaoDoBoard, change: 45 }, { indicator: Indicator.RiscoDeDemissao, change: 70 }] },
            { text: 'Criar projeto secreto de digitalização.', cost: { min: 1, max: 3 }, impacts: [{ indicator: Indicator.EstabilidadeDaEmpresa, change: 5 }, { indicator: Indicator.RelevanciaDeMercado, change: 5 }, { indicator: Indicator.PressaoDoBoard, change: 15 }, { indicator: Indicator.RiscoDeDemissao, change: 25 }] },
            { text: 'Criar linha experimental de câmeras digitais.', cost: { min: 4, max: 7 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 15 }, { indicator: Indicator.SaudeFinanceira, change: -8 }, { indicator: Indicator.PressaoDoBoard, change: 25 }, { indicator: Indicator.RiscoDeDemissao, change: 50 }] },
        ],
    },
    {
        id: 6,
        year: 1994,
        context: "A reputação da marca, antes impecável, está sendo manchada. A imprensa questiona a integridade da liderança da Kodak, e concorrentes como a Fujifilm começam a usar isso a seu favor no marketing.",
        event: 'Escândalo interno: assédio e corrupção são expostos na mídia.',
        decisions: [
            { text: 'Negar e atacar os jornalistas.', cost: { min: 0, max: 0 }, impacts: [{ indicator: Indicator.RiscoDeDemissao, change: 95 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: -30 }, { indicator: Indicator.PressaoDoBoard, change: 50 }] },
            { text: 'Contratar auditoria externa e reformular cultura.', cost: { min: 2, max: 5 }, impacts: [{ indicator: Indicator.EstabilidadeDaEmpresa, change: 15 }, { indicator: Indicator.RelevanciaDeMercado, change: 5 }, { indicator: Indicator.PressaoDoBoard, change: -10 }, { indicator: Indicator.RiscoDeDemissao, change: 15 }] },
            { text: 'Demitir board e propor nova governança.', cost: { min: 3, max: 6 }, impacts: [{ indicator: Indicator.EstabilidadeDaEmpresa, change: -15 }, { indicator: Indicator.PressaoDoBoard, change: 50 }, { indicator: Indicator.SaudeFinanceira, change: -6 }, { indicator: Indicator.RiscoDeDemissao, change: 70 }] },
        ],
    },
    {
        id: 7,
        year: 1996,
        context: "Serviços como o PhotoNet começam a oferecer digitalização e compartilhamento de fotos online. A Kodak possui uma tecnologia semelhante (Ofoto), mas hesita em promovê-la com medo de canibalizar as vendas de impressões.",
        event: 'Popularização da internet e primeiros serviços de fotografia online.',
        decisions: [
            { text: 'Ignorar tendência e dobrar marketing analógico.', cost: { min: 0, max: 0 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: -30 }, { indicator: Indicator.SaudeFinanceira, change: 5 }, { indicator: Indicator.PressaoDoBoard, change: 50 }, { indicator: Indicator.RiscoDeDemissao, change: 80 }] },
            { text: 'Criar startup interna focada em foto digital.', cost: { min: 4, max: 8 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 15 }, { indicator: Indicator.SaudeFinanceira, change: -8 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: -5 }, { indicator: Indicator.PressaoDoBoard, change: 25 }, { indicator: Indicator.RiscoDeDemissao, change: 60 }] },
            { text: 'Adquirir empresa de tecnologia web.', cost: { min: 2, max: 5 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 10 }, { indicator: Indicator.PressaoDoBoard, change: 25 }, { indicator: Indicator.RiscoDeDemissao, change: 65 }, { indicator: Indicator.SaudeFinanceira, change: -5 }] },
        ],
    }
];

const ACT_TWO_DATA: Act = [
    {
        id: 8,
        year: 1998,
        context: "A 'guerra civil' interna é real. Executivos da divisão de filmes vetam propostas de marketing para câmeras digitais, temendo que isso acelere o fim de seu domínio. Reuniões estratégicas terminam em impasse.",
        event: 'Disputas internas entre setores de filmes tradicionais e digitais paralisam decisões estratégicas.',
        decisions: [
            { text: 'Criar um comitê de inovação externo neutro.', cost: { min: 5, max: 10 }, impacts: [{ indicator: Indicator.EstabilidadeDaEmpresa, change: 5 }, { indicator: Indicator.PressaoDoBoard, change: 20 }, { indicator: Indicator.RelevanciaDeMercado, change: 5 }, { indicator: Indicator.RiscoDeDemissao, change: 25 }] },
            { text: 'Aumentar o orçamento de P&D digital mesmo com resistências.', cost: { min: 1, max: 3 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 10 }, { indicator: Indicator.PressaoDoBoard, change: 40 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: -10 }, { indicator: Indicator.RiscoDeDemissao, change: 45 }] },
            { text: 'Aguardar o próximo ciclo orçamentário para tentar consenso.', cost: { min: 0, max: 0 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: -20 }, { indicator: Indicator.PressaoDoBoard, change: 45 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: -15 }, { indicator: Indicator.RiscoDeDemissao, change: 60 }] }
        ]
    },
    {
        id: 9,
        year: 1999,
        context: "A Kodak tem uma forte aliança com varejistas físicos como Walmart e Kmart. Há um medo real de que criar uma loja online possa azedar essas relações lucrativas e essenciais para a distribuição de filmes.",
        event: 'Internet começa a impactar o consumo de imagem. E-commerces de câmeras crescem, e a Amazon desponta.',
        decisions: [
            { text: 'Criar uma loja online própria.', cost: { min: 4, max: 8 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 20 }, { indicator: Indicator.RiscoDeDemissao, change: 75 }, { indicator: Indicator.PressaoDoBoard, change: 30 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: -10 }] },
            { text: 'Fazer parcerias com varejistas digitais.', cost: { min: 1, max: 2 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 10 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: 5 }, { indicator: Indicator.PressaoDoBoard, change: 15 }, { indicator: Indicator.RiscoDeDemissao, change: 20 }] },
            { text: 'Ignorar a tendência e focar no varejo físico.', cost: { min: 0, max: 0 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: -30 }, { indicator: Indicator.PressaoDoBoard, change: 50 }, { indicator: Indicator.RiscoDeDemissao, change: 85 }] }
        ]
    },
    {
        id: 10,
        year: 2000,
        context: "O estouro da bolha da internet é visto por muitos na diretoria como uma validação de sua abordagem cautelosa. 'Eu avisei', é uma frase comum nos corredores, ignorando que players digitais sólidos como a Sony continuam a crescer.",
        event: 'Bolha da internet. Empresas digitais quebram, mas outras crescem exponencialmente.',
        decisions: [
            { text: 'Investir em aquisições de startups promissoras.', cost: { min: 5, max: 10 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 20 }, { indicator: Indicator.RiscoDeDemissao, change: 80 }, { indicator: Indicator.PressaoDoBoard, change: 35 }, { indicator: Indicator.SaudeFinanceira, change: -10 }] },
            { text: 'Criar um laboratório interno digital.', cost: { min: 2, max: 5 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 10 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: 5 }, { indicator: Indicator.RiscoDeDemissao, change: 30 }, { indicator: Indicator.PressaoDoBoard, change: 15 }] },
            { text: 'Manter foco no core business tradicional.', cost: { min: 0, max: 0 }, impacts: [{ indicator: Indicator.EstabilidadeDaEmpresa, change: 10 }, { indicator: Indicator.RelevanciaDeMercado, change: -25 }, { indicator: Indicator.PressaoDoBoard, change: 45 }, { indicator: Indicator.RiscoDeDemissao, change: 70 }] }
        ]
    }
];

const ACT_THREE_DATA: Act = [
    {
        id: 11,
        year: 2002,
        context: "Pela primeira vez na história da empresa, as vendas de rolos de filme e câmeras analógicas mostram um declínio significativo. O pânico começa a se instalar discretamente em alguns departamentos.",
        event: 'Câmeras digitais começam a substituir filmes, e concorrentes como Sony e Canon lideram o setor.',
        decisions: [
            { text: 'Comprar uma fabricante asiática emergente.', cost: { min: 8, max: 15 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 25 }, { indicator: Indicator.RiscoDeDemissao, change: 90 }, { indicator: Indicator.SaudeFinanceira, change: -15 }, { indicator: Indicator.PressaoDoBoard, change: 40 }] },
            { text: 'Reposicionar a marca como digital e sustentável.', cost: { min: 4, max: 8 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 15 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: 5 }, { indicator: Indicator.RiscoDeDemissao, change: 30 }, { indicator: Indicator.PressaoDoBoard, change: 20 }] },
            { text: 'Defender o legado e dobrar aposta no analógico premium.', cost: { min: 2, max: 4 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: -35 }, { indicator: Indicator.PressaoDoBoard, change: 55 }, { indicator: Indicator.RiscoDeDemissao, change: 90 }, { indicator: Indicator.SaudeFinanceira, change: 5 }] }
        ]
    },
    {
        id: 12,
        year: 2004,
        context: "O escândalo abala a confiança de grandes clientes corporativos e governamentais. Contratos importantes estão em risco, e a percepção do mercado é que a Kodak perdeu seu rumo ético.",
        event: 'Escândalo interno de corrupção envolvendo contratos governamentais. A confiança do mercado abala.',
        decisions: [
            { text: 'Contratar auditoria externa e fazer limpa.', cost: { min: 4, max: 7 }, impacts: [{ indicator: Indicator.EstabilidadeDaEmpresa, change: 15 }, { indicator: Indicator.PressaoDoBoard, change: -10 }, { indicator: Indicator.RiscoDeDemissao, change: 20 }] },
            { text: 'Demitir os envolvidos sem investigar a fundo.', cost: { min: 1, max: 3 }, impacts: [{ indicator: Indicator.EstabilidadeDaEmpresa, change: -5 }, { indicator: Indicator.RiscoDeDemissao, change: 65 }, { indicator: Indicator.PressaoDoBoard, change: 30 }] },
            { text: 'Tentar abafar o caso e ganhar tempo.', cost: { min: 0, max: 0 }, impacts: [{ indicator: Indicator.EstabilidadeDaEmpresa, change: -35 }, { indicator: Indicator.RiscoDeDemissao, change: 95 }, { indicator: Indicator.PressaoDoBoard, change: 55 }] }
        ]
    },
    {
        id: 13,
        year: 2006,
        context: "A Kodak já possui o site de compartilhamento de fotos Ofoto, mas não consegue capitalizar sobre ele. A gestão não entende o conceito de 'rede social' e continua a focar apenas na venda de impressões a partir do site.",
        event: 'Redes sociais como Facebook e YouTube começam a explodir. Imagem vira parte do dia a dia online.',
        decisions: [
            { text: 'Criar plataforma própria de compartilhamento de imagens.', cost: { min: 5, max: 10 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 15 }, { indicator: Indicator.RiscoDeDemissao, change: 55 }, { indicator: Indicator.PressaoDoBoard, change: 30 }] },
            { text: 'Licenciar tecnologias para redes sociais.', cost: { min: 2, max: 5 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 10 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: 5 }, { indicator: Indicator.RiscoDeDemissao, change: 15 }, { indicator: Indicator.PressaoDoBoard, change: -5 }] },
            { text: 'Ignorar redes sociais e focar no mercado profissional.', cost: { min: 0, max: 0 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: -35 }, { indicator: Indicator.PressaoDoBoard, change: 50 }, { indicator: Indicator.RiscoDeDemissao, change: 80 }] }
        ]
    },
    {
        id: 14,
        year: 2008,
        context: "A empresa já está financeiramente enfraquecida por anos de más decisões. A crise global atinge a Kodak com força total, tornando as já difíceis demissões e cortes de orçamento uma necessidade brutal para a sobrevivência.",
        event: 'Crise financeira global. Orçamentos de inovação e marketing são cortados.',
        decisions: [
            { text: 'Congelar todas as inovações e manter operação enxuta.', cost: { min: 0, max: 0 }, impacts: [{ indicator: Indicator.SaudeFinanceira, change: 10 }, { indicator: Indicator.RelevanciaDeMercado, change: -20 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: 10 }, { indicator: Indicator.PressaoDoBoard, change: 15 }, { indicator: Indicator.RiscoDeDemissao, change: 20 }] },
            { text: 'Reduzir equipes tradicionais e manter projetos digitais.', cost: { min: 3, max: 6 }, impacts: [{ indicator: Indicator.EstabilidadeDaEmpresa, change: -20 }, { indicator: Indicator.RelevanciaDeMercado, change: 10 }, { indicator: Indicator.PressaoDoBoard, change: 35 }, { indicator: Indicator.RiscoDeDemissao, change: 50 }] },
            { text: 'Cortar dividendos e reinvestir em longo prazo.', cost: { min: 2, max: 4 }, impacts: [{ indicator: Indicator.PressaoDoBoard, change: 60 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: 10 }, { indicator: Indicator.RiscoDeDemissao, change: 50 }, { indicator: Indicator.SaudeFinanceira, change: 5 }] }
        ]
    },
    {
        id: 15,
        year: 2010,
        context: "As vendas das câmeras digitais EasyShare, antes um ponto positivo, estão em queda livre à medida que os smartphones melhoram suas câmeras. A empresa não tem uma estratégia para o mundo móvel.",
        event: 'Câmeras começam a ser incorporadas em celulares. Parcerias entre Apple e fabricantes de lentes surgem.',
        decisions: [
            { text: 'Criar unidade de sensores para celulares.', cost: { min: 4, max: 8 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 15 }, { indicator: Indicator.RiscoDeDemissao, change: 65 }, { indicator: Indicator.PressaoDoBoard, change: 30 }] },
            { text: 'Fazer parceria com a Nokia.', cost: { min: 2, max: 5 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: 10 }, { indicator: Indicator.EstabilidadeDaEmpresa, change: 5 }, { indicator: Indicator.RiscoDeDemissao, change: 35 }, { indicator: Indicator.PressaoDoBoard, change: 15 }] },
            { text: 'Lançar uma linha de câmeras de bolso premium.', cost: { min: 3, max: 6 }, impacts: [{ indicator: Indicator.RelevanciaDeMercado, change: -15 }, { indicator: Indicator.PressaoDoBoard, change: 40 }, { indicator: Indicator.SaudeFinanceira, change: 5 }, { indicator: Indicator.RiscoDeDemissao, change: 60 }] }
        ]
    },
    {
        id: 16,
        year: 2011,
        context: "A moral interna está no fundo do poço. A reputação da empresa está em frangalhos, e os melhores talentos começam a abandonar o navio. O ar na sede de Rochester é de derrota iminente, às vésperas do pedido de falência.",
        event: 'Casos de assédio e discriminação na sede da Kodak vazam para a imprensa. Reputação afetada.',
        decisions: [
            { text: 'Criar comitê de ética com participação externa.', cost: { min: 3, max: 6 }, impacts: [{ indicator: Indicator.EstabilidadeDaEmpresa, change: 20 }, { indicator: Indicator.PressaoDoBoard, change: -10 }, { indicator: Indicator.RiscoDeDemissao, change: 5 }] },
            { text: 'Substituir parte da liderança envolvida.', cost: { min: 1, max: 3 }, impacts: [{ indicator: Indicator.EstabilidadeDaEmpresa, change: -5 }, { indicator: Indicator.RiscoDeDemissao, change: 40 }, { indicator: Indicator.PressaoDoBoard, change: 15 }] },
            { text: 'Negar os casos oficialmente e adotar ações discretas.', cost: { min: 0, max: 0 }, impacts: [{ indicator: Indicator.EstabilidadeDaEmpresa, change: -40 }, { indicator: Indicator.RiscoDeDemissao, change: 95 }, { indicator: Indicator.PressaoDoBoard, change: 60 }] }
        ]
    }
];

export const ALL_ROUNDS: Act = [...ACT_ONE_DATA, ...ACT_TWO_DATA, ...ACT_THREE_DATA];
export const ACT_BREAKPOINTS = {
  act1: ACT_ONE_DATA.length,
  act2: ACT_ONE_DATA.length + ACT_TWO_DATA.length
};
