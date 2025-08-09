
import React, { useState, useCallback, useEffect } from 'react';
import type { GameState, Decision, NarrativeLogEntry } from './types';
import { Indicator, NarrativeLogEntryType } from './types';
import { ALL_ROUNDS, INITIAL_GAME_STATE, MAX_INDICATOR_VALUE, MIN_INDICATOR_VALUE, ACT_BREAKPOINTS } from './constants';
import { getNarrativeFeedback } from './services/geminiService';
import StatusBar from './components/StatusBar';
import NarrativeLog from './components/NarrativeLog';
import GameEndScreen from './components/GameEndScreen';
import DecisionBar from './components/DecisionBar';

const App: React.FC = () => {
    const [gameState, setGameState] = useState<GameState>(INITIAL_GAME_STATE);
    const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
    const [narrativeLog, setNarrativeLog] = useState<NarrativeLogEntry[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isGameOver, setIsGameOver] = useState(false);
    const [gameOverMessage, setGameOverMessage] = useState('');

    const restartGame = useCallback(() => {
        setGameState(INITIAL_GAME_STATE);
        setCurrentRoundIndex(0);
        setNarrativeLog([]);
        setIsGameOver(false);
        setGameOverMessage('');
        setIsLoading(false);
    }, []);
    
    useEffect(() => {
        if (isGameOver) return;

        const {
            [Indicator.SaudeFinanceira]: health,
            [Indicator.RiscoDeDemissao]: risk,
            [Indicator.PressaoDoBoard]: pressure,
            [Indicator.EstabilidadeDaEmpresa]: stability,
            [Indicator.RelevanciaDeMercado]: relevance,
            [Indicator.Orcamento]: budget
        } = gameState;

        if (budget <= MIN_INDICATOR_VALUE) {
            setIsGameOver(true);
            setGameOverMessage('Orçamento Esgotado! A empresa não tem mais capital para operar. A Kodak vai à falência.');
        } else if (health <= MIN_INDICATOR_VALUE) {
            setIsGameOver(true);
            setGameOverMessage('Falência! Os cofres da empresa estão vazios. A Kodak entra em colapso por dificuldades financeiras.');
        } else if (stability <= MIN_INDICATOR_VALUE) {
            setIsGameOver(true);
            setGameOverMessage('Colapso da empresa! O caos interno e a instabilidade destruíram a empresa.');
        } else if (relevance <= MIN_INDICATOR_VALUE) {
            setIsGameOver(true);
            setGameOverMessage('Irrelevante! O mundo seguiu em frente e a Kodak tornou-se uma relíquia do passado sob sua supervisão.');
        } else if (risk >= MAX_INDICATOR_VALUE || pressure >= MAX_INDICATOR_VALUE) {
            setIsGameOver(true);
            setGameOverMessage('Demissão Sumária! Seja pela pressão insustentável do conselho ou pelo alto risco de suas ações, a sua posição tornou-se insustentável. Você foi removido do cargo.');
        } else if (currentRoundIndex >= ALL_ROUNDS.length) {
            setIsGameOver(true);
            setGameOverMessage('Você conseguiu! Guiou a Kodak por três décadas turbulentas e a manteve relevante no século XXI. Seu legado está garantido.');
        }
    }, [gameState, currentRoundIndex, isGameOver]);

    const handleDecision = useCallback(async (decision: Decision, investedAmount: number) => {
        setIsLoading(true);

        const newEntries: NarrativeLogEntry[] = [];

        // 1. Log decision
        newEntries.push({
            id: Date.now(),
            type: NarrativeLogEntryType.DECISION,
            text: decision.text,
            cost: investedAmount,
        });

        // 2. Calculate new game state
        const newGameState = { ...gameState };

        // Subtract cost from budget
        newGameState[Indicator.Orcamento] -= investedAmount;
        
        // Calculate scaled impacts
        decision.impacts.forEach(impact => {
            let investmentRatio = 1.0; // Default to full impact for 0-cost decisions
            if (decision.cost.max > 0) {
                investmentRatio = investedAmount / decision.cost.max;
            }
            
            const scaledChange = impact.change * investmentRatio;
            
            const currentValue = newGameState[impact.indicator];
            const newValue = currentValue + scaledChange;
            newGameState[impact.indicator] = Math.max(MIN_INDICATOR_VALUE, Math.min(MAX_INDICATOR_VALUE, newValue));
        });

        // 3. Get feedback from AI
        const roundData = ALL_ROUNDS[currentRoundIndex];
        const feedback = await getNarrativeFeedback(roundData, decision, investedAmount);
        newEntries.push({
            id: Date.now() + 1,
            type: NarrativeLogEntryType.FEEDBACK,
            text: feedback,
        });
        
        // 4. Check for act transitions
        const nextRoundIndex = currentRoundIndex + 1;
        if (nextRoundIndex === ACT_BREAKPOINTS.act1) {
             newEntries.push({ id: Date.now() + 2, type: NarrativeLogEntryType.SYSTEM, text: '=== FIM DO ATO 1: A AMEAÇA DIGITAL (1981-1996) ===' });
        } else if (nextRoundIndex === ACT_BREAKPOINTS.act2) {
             newEntries.push({ id: Date.now() + 2, type: NarrativeLogEntryType.SYSTEM, text: '=== FIM DO ATO 2: A ASCENSÃO DA INTERNET (1998-2000) ===' });
        }

        // 5. Update states
        setNarrativeLog(prevLog => [...prevLog, ...newEntries]);
        setGameState(newGameState);
        setCurrentRoundIndex(nextRoundIndex);
        setIsLoading(false);

    }, [currentRoundIndex, gameState]);

    const currentRound = ALL_ROUNDS[currentRoundIndex];

    const isSoftLocked = currentRound && currentRound.decisions.every(d => d.cost.min > gameState[Indicator.Orcamento]);

    const handleBankruptcy = () => {
        setIsGameOver(true);
        setGameOverMessage('Falência por Inércia! Sem fundos para tomar qualquer ação, você paralisou a empresa. A única opção é pedir demissão.');
    }

    return (
        <div className="min-h-screen bg-gray-900 text-green-400 p-4 sm:p-6 lg:p-8 flex items-center justify-center">
            <div className="w-full max-w-5xl h-[95vh] max-h-[800px] border-4 border-gray-700 bg-black shadow-lg shadow-green-500/10 p-4 flex flex-col space-y-4">
                <header className="border-b-4 border-gray-700 pb-2 flex-shrink-0">
                    <h1 className="text-3xl sm:text-4xl text-center text-green-500">A ENCRUZILHADA DA KODAK</h1>
                    <StatusBar gameState={gameState} />
                </header>
                
                {isGameOver ? (
                    <main className="flex-grow flex flex-col overflow-hidden">
                       <GameEndScreen message={gameOverMessage} onRestart={restartGame} finalState={gameState} />
                    </main>
                ) : (
                    <>
                        <main className="flex-grow my-2 overflow-y-auto pr-2">
                             <NarrativeLog log={narrativeLog} isLoading={isLoading} round={currentRound} />
                        </main>
                        <footer className="flex-shrink-0 border-t-4 border-gray-700 pt-4">
                            {isSoftLocked ? (
                                <div className="flex justify-center">
                                    <button 
                                        onClick={handleBankruptcy}
                                        className="text-lg p-3 bg-red-900 border-2 border-red-700 hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-black transition-colors duration-200"
                                    >
                                        Você quebrou a empresa, peça demissão
                                    </button>
                                </div>
                            ) : (
                                <DecisionBar 
                                    round={currentRound} 
                                    onDecision={handleDecision} 
                                    isLoading={isLoading}
                                    budget={gameState[Indicator.Orcamento]}
                                />
                            )}
                        </footer>
                    </>
                )}
            </div>
        </div>
    );
};

export default App;
