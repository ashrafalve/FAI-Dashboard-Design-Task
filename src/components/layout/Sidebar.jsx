import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    Home,
    Phone,
    CalendarDays,
    Settings,
    LogOut,
    Zap
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    const menuItems = [
        { name: 'Dashboard Overview', icon: Home, path: '/' },
        { name: 'Call Logs', icon: Phone, path: '/call-logs' },
        { name: 'Appointments', icon: CalendarDays, path: '/appointments' },
        { name: 'Settings', icon: Settings, path: '/settings' },
    ];

    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <div className="logo-icon">
                    <Zap size={24} />
                </div>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <item.icon size={20} className="nav-icon" />
                        <span>{item.name}</span>

                        <div className="active-glow"></div>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button className="nav-item logout-btn">
                    <LogOut size={20} className="nav-icon" />
                    <span>Log Out</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
