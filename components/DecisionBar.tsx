import React, { useState, useEffect } from 'react';
import type { Round, Decision } from '../types';

interface DecisionBarProps {
    round: Round;
    onDecision: (decision: Decision, investedAmount: number) => void;
    isLoading: boolean;
    budget: number;
}

const DecisionBar: React.FC<DecisionBarProps> = ({ round, onDecision, isLoading, budget }) => {
    const [investmentValues, setInvestmentValues] = useState<{ [key: number]: number }>({});

    useEffect(() => {
        if (round) {
            const initialValues: { [key: number]: number } = {};
            round.decisions.forEach((decision, index) => {
                initialValues[index] = decision.cost.min;
            });
            setInvestmentValues(initialValues);
        }
    }, [round]);

    if (!round) {
        return null;
    }

    const handleSliderChange = (index: number, value: string) => {
        setInvestmentValues(prev => ({ ...prev, [index]: Number(value) }));
    };
    
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {round.decisions.map((decision, index) => {
                const investment = investmentValues[index] ?? decision.cost.min;
                const isUnaffordable = investment > budget;
                
                return (
                    <div key={index} className={`flex flex-col justify-between p-3 bg-gray-800 border-2 ${isUnaffordable ? 'border-red-500' : 'border-gray-700'}`}>
                        <div>
                            <p className="text-base text-green-300">{decision.text}</p>
                        </div>
                        <div className="mt-4">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm text-yellow-400">Investimento:</span>
                                <span className={`text-lg font-bold ${isUnaffordable ? 'text-red-500' : 'text-green-400'}`}>
                                    {investment.toFixed(1)}MM
                                </span>
                            </div>
                            <input
                                type="range"
                                min={decision.cost.min}
                                max={decision.cost.max}
                                value={investment}
                                step="0.5"
                                onChange={(e) => handleSliderChange(index, e.target.value)}
                                disabled={isLoading || decision.cost.min === decision.cost.max}
                                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500 disabled:accent-gray-600"
                            />
                            <button
                                onClick={() => onDecision(decision, investment)}
                                disabled={isLoading || isUnaffordable}
                                className="mt-3 w-full text-lg p-2 bg-green-800 border-2 border-green-700 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-black transition-colors duration-200 disabled:bg-gray-600 disabled:border-gray-500 disabled:text-gray-400 disabled:cursor-not-allowed"
                            >
                                Confirmar
                            </button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default DecisionBar;
