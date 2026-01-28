import React from 'react';
import {
    Phone,
    Bot,
    ArrowRightLeft,
    CalendarCheck,
    CircleX,
    Clock
} from 'lucide-react';
import Topbar from '../components/layout/Topbar';
import StatsCard from '../components/dashboard/StatsCard';
import CallTrendsChart from '../components/dashboard/CallTrendsChart';
import RecentActivity from '../components/dashboard/RecentActivity';
import TopRepairRequests from '../components/dashboard/TopRepairRequests';
import './Dashboard.css';

const Dashboard = () => {
    const stats = [
        { title: 'Total Calls Today', value: '127', change: '+12%', isPositive: true, icon: Phone, color: 'linear-gradient(180deg, #2B7FFF 0%, #00B8DB 100%)' },
        { title: 'AI-Handled Calls', value: '98', change: '+77%', isPositive: true, icon: Bot, color: 'linear-gradient(180deg, #AD46FF 0%, #F6339A 100%)' },
        { title: 'Warm Transfer', value: '23', change: '+18%', isPositive: true, icon: ArrowRightLeft, color: 'linear-gradient(180deg, #FF6900 0%, #FB2C36 100%)' },
        { title: 'Appointments Booked', value: '34', change: '+8%', isPositive: true, icon: CalendarCheck, color: 'linear-gradient(180deg, #00C950 0%, #00BC7D 100%)' },
        { title: 'Missed/Failed Calls', value: '6', change: '-3%', isPositive: false, icon: CircleX, color: 'linear-gradient(180deg, #FB2C36 0%, #FF2056 100%)' },
        { title: 'Avg Call Duration', value: '3:42', change: '+15%', isPositive: true, icon: Clock, color: 'linear-gradient(180deg, #615FFF 0%, #2B7FFF 100%)' },
    ];

    return (
        <div className="dashboard-page page-base">
            <Topbar title="Dashboard Overview" />

            <div className="dashboard-content content-base">
                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <StatsCard key={index} {...stat} />
                    ))}
                </div>

                <div className="dashboard-main-grid">
                    <div className="chart-section">
                        <CallTrendsChart />
                    </div>

                    <div className="bottom-grid">
                        <RecentActivity />
                        <TopRepairRequests />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
