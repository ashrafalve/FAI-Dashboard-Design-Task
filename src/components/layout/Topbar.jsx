import React from 'react';
import { Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Topbar.css';

const Topbar = ({ title }) => {
    return (
        <div className="topbar">
            <h1 className="page-title">{title}</h1>
            <div className="topbar-actions">
                <button className="icon-btn">
                    <Bell size={20} />
                    <span className="notification-dot"></span>
                </button>
                <Link to="/settings" className="user-profile">
                    <img
                        src="/profile.png"
                        alt="User Avatar"
                        className="avatar"
                    />
                </Link>
            </div>
        </div>
    );
};

export default Topbar;
