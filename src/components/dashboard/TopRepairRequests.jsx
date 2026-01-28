import React from 'react';
import './TopRepairRequests.css';

const requests = [
    { name: 'Screen Repair', count: 156, percentage: 85, color: 'var(--primary)' },
    { name: 'Battery Replacement', count: 89, percentage: 50, color: 'var(--accent-blue)' },
    { name: 'Back Glass Repair', count: 67, percentage: 35, color: 'var(--accent-purple)' },
    { name: 'Software Issues', count: 45, percentage: 25, color: 'var(--accent-green)' },
];

const TopRepairRequests = () => {
    return (
        <div className="repairs-container">
            <h3>Top Repair Requests</h3>
            <div className="repairs-list">
                {requests.map((item) => (
                    <div key={item.name} className="repair-item">
                        <div className="repair-info">
                            <span>{item.name}</span>
                            <span className="repair-count">{item.count} requests</span>
                        </div>
                        <div className="progress-bar-bg">
                            <div
                                className="progress-bar-fill"
                                style={{
                                    width: `${item.percentage}%`,
                                    backgroundColor: item.color,
                                    boxShadow: `0 0 10px ${item.color}50`
                                }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TopRepairRequests;
