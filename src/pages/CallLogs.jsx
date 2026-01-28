import React, { useState } from 'react';
import {
    Search,
    ChevronDown,
    CirclePlay,
    Phone,
    FileText,
    Clock,
    CheckCircle2,
    AlertCircle,
    ArrowLeft
} from 'lucide-react';
import Topbar from '../components/layout/Topbar';
import './CallLogs.css';

const callsData = [
    { id: 1, phone: '+1 (555) 345-6789', date: '2025-12-16', time: '09:42 AM', duration: '5:23', outcome: 'Quote Provided', type: 'AI Resolved', repairType: 'Screen', status: 'AI Resolved', statusClass: 'badge-ai' },
    { id: 2, phone: '+1 (555) 345-6789', date: '2025-12-16', time: '09:42 AM', duration: '5:23', outcome: 'Escalated to technician', type: 'Warm Transfer', repairType: 'Software', status: 'Warm Transfer', statusClass: 'badge-transfer' },
    { id: 3, phone: '+1 (555) 345-6789', date: '2025-12-16', time: '09:42 AM', duration: '5:23', outcome: 'Appointment Booked', type: 'Appointment', repairType: 'Battery', status: 'Appointment', statusClass: 'badge-apt' },
    { id: 4, phone: '+1 (555) 345-6789', date: '2025-12-16', time: '09:42 AM', duration: '0:20', outcome: 'Call Dropped', type: 'Dropped', repairType: 'Unknown', status: 'Dropped', statusClass: 'badge-drop' },
    { id: 5, phone: '+1 (555) 345-6789', date: '2025-12-16', time: '09:42 AM', duration: '5:23', outcome: 'Quote Provided', type: 'AI Resolved', repairType: 'Screen', status: 'AI Resolved', statusClass: 'badge-ai' },
];

const CallLogs = () => {
    const [selectedCall, setSelectedCall] = useState(callsData[0]);
    const [showMobileDetail, setShowMobileDetail] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');


    const [typeFilter, setTypeFilter] = useState('All Type');
    const [issueFilter, setIssueFilter] = useState('All Issues');
    const [dateFilter, setDateFilter] = useState('Today');

    const handleCallClick = (call) => {
        setSelectedCall(call);
        setShowMobileDetail(true);
        window.scrollTo(0, 0);
    };

    const filteredCalls = callsData.filter(call => {
        const matchesSearch =
            call.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
            call.outcome.toLowerCase().includes(searchQuery.toLowerCase()) ||
            call.repairType.toLowerCase().includes(searchQuery.toLowerCase()) ||
            call.status.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesType = typeFilter === 'All Type' || call.status === typeFilter;
        const matchesIssue = issueFilter === 'All Issues' || call.repairType === issueFilter;

        const matchesDate = dateFilter === 'All Time' || true;

        return matchesSearch && matchesType && matchesIssue && matchesDate;
    });

    return (
        <div className="call-logs-page page-base">
            <Topbar title="Call Logs & History" />

            <div className="call-logs-content content-base">
                {!showMobileDetail && (
                    <div className="filters-bar">
                        <div className="search-box">
                            <Search size={18} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search by phone, outcome, or type..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="dropdown-group">
                            <div className="select-wrapper">
                                <select
                                    className="filter-dropdown"
                                    value={typeFilter}
                                    onChange={(e) => setTypeFilter(e.target.value)}
                                >
                                    <option value="All Type">All Type</option>
                                    <option value="AI Resolved">AI Resolved</option>
                                    <option value="Warm Transfer">Warm Transfer</option>
                                    <option value="Appointment">Appointment</option>
                                    <option value="Dropped">Dropped</option>
                                </select>
                                <ChevronDown size={14} className="select-arrow" />
                            </div>

                            <div className="select-wrapper">
                                <select
                                    className="filter-dropdown"
                                    value={issueFilter}
                                    onChange={(e) => setIssueFilter(e.target.value)}
                                >
                                    <option value="All Issues">All Issues</option>
                                    <option value="Screen">Screen</option>
                                    <option value="Software">Software</option>
                                    <option value="Battery">Battery</option>
                                    <option value="Unknown">Unknown</option>
                                </select>
                                <ChevronDown size={14} className="select-arrow" />
                            </div>

                            <div className="select-wrapper">
                                <select
                                    className="filter-dropdown"
                                    value={dateFilter}
                                    onChange={(e) => setDateFilter(e.target.value)}
                                >
                                    <option value="Today">Today</option>
                                    <option value="All Time">All Time</option>
                                </select>
                                <ChevronDown size={14} className="select-arrow" />
                            </div>
                        </div>
                    </div>
                )}

                <div className="logs-main-grid">
                    <section className={`call-list-section ${showMobileDetail ? 'mobile-hidden' : ''}`}>
                        <div className="call-list-card glass-card">
                            <div className="list-header">
                                <h3>Call List</h3>
                                <span className="count-badge">{filteredCalls.length}</span>
                            </div>
                            <div className="call-list">
                                {filteredCalls.length > 0 ? (
                                    filteredCalls.map((call) => (
                                        <div
                                            key={call.id}
                                            className={`call-item ${selectedCall.id === call.id ? 'active' : ''}`}
                                            onClick={() => handleCallClick(call)}
                                        >
                                            <div className="call-icon-box">
                                                <Phone size={20} />
                                            </div>
                                            <div className="call-summary">
                                                <div className="call-header">
                                                    <div className="call-title-meta">
                                                        <span className="call-phone">{call.phone}</span>
                                                        <div className="call-date-time">{call.date} • {call.time}</div>
                                                    </div>
                                                    <span className={`badge-base ${call.statusClass}`}>
                                                        {call.status}
                                                    </span>
                                                </div>
                                                <div className="call-footer">
                                                    <div className="meta-item"><Clock size={12} /> {call.duration}</div>
                                                    <div className="meta-item">
                                                        {call.status === 'Dropped' ? <AlertCircle size={12} /> : <CheckCircle2 size={12} />}
                                                        {call.outcome}
                                                    </div>
                                                    <span className="issue-badge">{call.repairType}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="no-results">No calls found matching your search.</div>
                                )}
                            </div>
                        </div>
                    </section>

                    <section className={`call-details-section ${showMobileDetail ? 'mobile-active' : ''}`}>
                        <div className="details-header">
                            <button className="mobile-back-btn" onClick={() => setShowMobileDetail(false)}>
                                <ArrowLeft size={20} />
                                <span>Back to History</span>
                            </button>
                        </div>

                        <div className="details-card glass-card">
                            <h3 className="details-title desktop-only">Call Details</h3>
                            <div className="info-grid">
                                {[
                                    { label: 'Phone Number', val: selectedCall.phone },
                                    { label: 'Duration', val: selectedCall.duration },
                                    { label: 'Date & Time', val: `${selectedCall.date} • ${selectedCall.time}` },
                                    { label: 'Issue Type', val: selectedCall.repairType }
                                ].map((item, idx) => (
                                    <div className="info-item" key={idx}>
                                        <label>{item.label}</label>
                                        <div className="info-text">{item.val}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="info-section">
                                <label>Call Type</label>
                                <span className={`badge-base ${selectedCall.statusClass}`} style={{ display: 'inline-block', padding: '6px 12px', fontSize: '12px' }}>
                                    {selectedCall.status}
                                </span>
                            </div>

                            <div className="info-section">
                                <label>Outcome</label>
                                <div className="info-text">{selectedCall.outcome}</div>
                            </div>

                            <button className="audio-player-btn">
                                <CirclePlay size={18} />
                                <span>Play Audio Recording</span>
                            </button>

                            <div className="transcript-area">
                                <div className="area-header">
                                    <FileText size={16} />
                                    <span>Conversation Transcript</span>
                                </div>
                                <div className="transcript-msgs">
                                    <div className="msg ai">
                                        <span className="role role-ai">AI Assistant</span>
                                        <p>Thank you for calling UBreakiFix! How can I help you today?</p>
                                    </div>
                                    <div className="msg user">
                                        <span className="role role-user">Customer</span>
                                        <p>My iPhone screen is cracked. How much would it cost to repair?</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default CallLogs;