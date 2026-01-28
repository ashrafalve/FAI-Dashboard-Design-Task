import React from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import './CallTrendsChart.css';

const data = [
    { name: 'Mon', calls: 50 },
    { name: 'Tue', calls: 65 },
    { name: 'Wed', calls: 58 },
    { name: 'Thu', calls: 75 },
    { name: 'Fri', calls: 82 },
    { name: 'Sat', calls: 90 },
    { name: 'Sun', calls: 60 },
];

const CallTrendsChart = () => {
    return (
        <div className="chart-container">
            <div className="chart-header">
                <div>
                    <h3>Call Trends - This Week</h3>
                    <p className="chart-subtitle">Total: 472 calls</p>
                </div>
                <select className="chart-filter">
                    <option>This Week</option>
                    <option>Last Week</option>
                </select>
            </div>

            <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'var(--text-dim)', fontSize: 12 }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'var(--text-dim)', fontSize: 12 }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'var(--bg-card)',
                                border: '1px solid var(--border)',
                                borderRadius: '8px',
                                color: 'var(--text-main)'
                            }}
                        />
                        <Area
                            type="monotone"
                            dataKey="calls"
                            stroke="var(--primary)"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorCalls)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default CallTrendsChart;
