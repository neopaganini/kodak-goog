import React from 'react';
import type { GameState } from '../types';
import { Indicator } from '../types';
import IndicatorBar from './IndicatorBar';
import { INDICATOR_DETAILS } from '../constants';

interface StatusBarProps {
    gameState: GameState;
}

const StatusBar: React.FC<StatusBarProps> = ({ gameState }) => {
    return (
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-2 sm:gap-4 mt-4 text-sm">
            {Object.values(Indicator).map((indicator) => (
                <IndicatorBar
                    key={indicator}
                    label={indicator}
                    value={gameState[indicator]}
                    icon={INDICATOR_DETAILS[indicator].icon}
                    color={INDICATOR_DETAILS[indicator].color}
                />
            ))}
        </div>
    );
};

export default StatusBar;
