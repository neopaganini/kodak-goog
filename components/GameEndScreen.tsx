
import React from 'react';
import type { GameState } from '../types';

interface GameEndScreenProps {
    message: string;
    finalState: GameState;
    onRestart: () => void;
}

const GameEndScreen: React.FC<GameEndScreenProps> = ({ message, onRestart }) => {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4 bg-black/50 border-2 border-gray-800">
            <h2 className="text-3xl text-red-500 mb-4">FIM DE JOGO</h2>
            <p className="text-xl text-green-300 mb-8">{message}</p>
            <button
                onClick={onRestart}
                className="text-2xl p-4 bg-green-700 border-2 border-green-500 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 focus:ring-offset-black transition-colors duration-200"
            >
                Reiniciar Simulação
            </button>
        </div>
    );
};

export default GameEndScreen;
