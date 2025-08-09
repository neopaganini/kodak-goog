
import React from 'react';
import { MAX_INDICATOR_VALUE } from '../constants';

interface IndicatorBarProps {
    label: string;
    value: number;
    icon: React.ReactNode;
    color: string;
}

const IndicatorBar: React.FC<IndicatorBarProps> = ({ label, value, icon, color }) => {
    const percentage = (value / MAX_INDICATOR_VALUE) * 100;

    return (
        <div className="flex flex-col space-y-1">
            <div className="flex items-center space-x-2 text-green-300 text-base">
                {icon}
                <span className="hidden sm:inline">{label.split(' ')[0]}</span>
            </div>
            <div className="w-full bg-gray-700 border border-gray-600 h-6 p-0.5">
                <div
                    className={`${color} h-full transition-all duration-500`}
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
};

export default IndicatorBar;
