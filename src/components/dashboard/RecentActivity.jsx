import React from 'react';
import './RecentActivity.css';

const activities = [
    { id: 1, text: 'AI booked appointment for iPhone 13 screen repair', time: '2 min ago', type: 'appointment' },
    { id: 2, text: 'Warm transfer to technician - Software issue', time: '5 min ago', type: 'transfer' },
    { id: 3, text: 'Quote provided for iPad battery replacement', time: '8 min ago', type: 'quote' },
    { id: 4, text: 'Call dropped after 12 seconds', time: '15 min ago', type: 'dropped' },
];

const RecentActivity = () => {
    return (
        <div className="activity-container">
            <h3>Recent Activity</h3>
            <div className="activity-list">
                {activities.map((activity) => (
                    <div key={activity.id} className="activity-item">
                        <div className={`activity-dot ${activity.type}`}></div>
                        <div className="activity-content">
                            <p className="activity-text">{activity.text}</p>
                            <span className="activity-time">{activity.time}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecentActivity;
