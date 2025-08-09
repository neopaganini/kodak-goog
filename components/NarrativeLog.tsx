import React, { useEffect, useRef } from 'react';
import type { NarrativeLogEntry, Round } from '../types';
import { NarrativeLogEntryType } from '../types';

interface NarrativeLogProps {
    log: NarrativeLogEntry[];
    isLoading: boolean;
    round: Round | undefined;
}

const BlinkingCursor: React.FC = () => {
    return <span className="inline-block w-2 h-5 bg-green-400 animate-pulse ml-1" />;
}

const NarrativeLog: React.FC<NarrativeLogProps> = ({ log, isLoading, round }) => {
    const endOfLogRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        endOfLogRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [log, round, isLoading]);

    return (
        <div className="h-full w-full text-green-300 text-lg leading-snug space-y-4">
            {log.length === 0 && !isLoading && (
                 <div className="mt-4 pt-4 border-t-2 border-green-700 border-dashed">
                    <p className="text-yellow-300">SISTEMA: Bem-vindo, CEO. O ano é 1981. O futuro da Kodak está em suas mãos. Seu primeiro briefing está abaixo.</p>
                 </div>
            )}

            {log.map((entry) => {
                switch (entry.type) {
                    case NarrativeLogEntryType.DECISION:
                        return (
                            <div key={entry.id}>
                                <p className="text-cyan-400">> {entry.text}
                                    {entry.cost !== undefined && <span className="text-yellow-400"> (Custo: {entry.cost.toFixed(1)}MM)</span>}
                                </p>
                            </div>
                        );
                    case NarrativeLogEntryType.FEEDBACK:
                        return (
                            <div key={entry.id} className="pb-3 mb-3 border-b border-dashed border-gray-800 last:border-b-0">
                                <p><span className="text-yellow-300">MEMO: </span>{entry.text}</p>
                            </div>
                        );
                    case NarrativeLogEntryType.SYSTEM:
                        return (
                            <div key={entry.id} className="text-center py-2">
                                <p className="text-yellow-400 bg-gray-800 inline-block px-4 py-1">{entry.text}</p>
                            </div>
                        )
                    default:
                        return null;
                }
            })}

            {/* Display current event */}
            {round && !isLoading && (
                 <div className="mt-4 pt-4 border-t-2 border-green-700 border-dashed">
                    <p className="text-2xl text-yellow-300 mb-2">Ano: {round.year}</p>
                    <div className="space-y-2 mb-4 p-3 bg-gray-800/50 border border-gray-700">
                        <p className="text-gray-400 italic"><span className="font-bold not-italic text-gray-300">Contexto Interno:</span> {round.context}</p>
                        <p className="text-green-300"><span className="font-bold text-green-200">Evento Global:</span> {round.event}</p>
                    </div>
                    <p className="text-yellow-300 mt-4">SISTEMA: Defina seu investimento e escolha sua ação...<BlinkingCursor/></p>
                 </div>
            )}
            
            {isLoading && (
                <p>
                    <span className="text-yellow-300">SISTEMA: </span>Processando decisão... aguardando relatório da sede...
                    <BlinkingCursor/>
                </p>
            )}
            <div ref={endOfLogRef} />
        </div>
    );
};

export default NarrativeLog;