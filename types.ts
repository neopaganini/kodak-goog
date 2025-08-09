export enum Indicator {
    RelevanciaDeMercado = 'Relevância de Mercado',
    SaudeFinanceira = 'Saúde Financeira',
    PressaoDoBoard = 'Pressão do Board',
    RiscoDeDemissao = 'Risco de Demissão',
    EstabilidadeDaEmpresa = 'Estabilidade da Empresa',
    Orcamento = 'Orçamento',
}

export interface Impact {
    indicator: Indicator;
    change: number;
}

export interface Decision {
    text: string;
    cost: { min: number; max: number };
    impacts: Impact[];
}

export interface Round {
    id: number;
    year: number;
    context: string;
    event: string;
    decisions: Decision[];
}

export type Act = Round[];

export interface GameState {
    [Indicator.RelevanciaDeMercado]: number;
    [Indicator.SaudeFinanceira]: number;
    [Indicator.PressaoDoBoard]: number;
    [Indicator.RiscoDeDemissao]: number;
    [Indicator.EstabilidadeDaEmpresa]: number;
    [Indicator.Orcamento]: number;
}

export enum NarrativeLogEntryType {
    DECISION = 'DECISION',
    FEEDBACK = 'FEEDBACK',
    SYSTEM = 'SYSTEM',
}

export interface NarrativeLogEntry {
    id: number;
    type: NarrativeLogEntryType;
    text: string;
    cost?: number;
}