import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import './StatsCard.css';

const StatsCard = ({ title, value, change, isPositive, icon: Icon, color }) => {
    return (
        <div className="stats-card">
            <div className="stats-info">
                <p className="stats-title">{title}</p>
                <h3 className="stats-value">{value}</h3>
                <div className={`stats-change ${isPositive ? 'positive' : 'negative'}`}>
                    {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    <span>{change}</span>
                </div>
            </div>
            <div className="stats-icon-container" style={{ background: color, color: '#fff' }}>
                <Icon size={24} />
            </div>
        </div>
    );
};

export default StatsCard;
