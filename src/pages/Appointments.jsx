import React, { useState } from 'react';
import {
    Calendar,
    CheckCircle2,
    AlertCircle,
    Copy,
    ChevronLeft,
    ChevronRight,
    Check
} from 'lucide-react';
import Topbar from '../components/layout/Topbar';
import './Appointments.css';

const summaryData = [
    { label: 'Total Booked', value: '34', change: '+8 this week', color: '#3bf64bff', icon: Calendar, iconColor: '#51A2FF' },
    { label: 'AI Booked', value: '28', sub: '82% of total', color: '#90A1B9', icon: CheckCircle2, iconColor: '#05DF72' },
    { label: 'Pending', value: '3', sub: 'Awaiting confirmation', color: '#90A1B9', icon: AlertCircle, iconColor: '#FDC700' },
];

const mockAppointments = Array.from({ length: 66 }, (_, i) => ({
    name: i % 2 === 0 ? 'Jane D' : 'John S',
    phone: `01960685${760 + (i % 10)}`,
    email: `${i % 2 === 0 ? 'jane' : 'john'}@gmail.com`,
    device: i % 3 === 0 ? 'Apple/Iphone 13pro' : 'Samsung S22/Ultra',
    type: i % 4 === 0 ? 'Screen' : 'Battery',
    date: `02/0${(i % 9) + 1}/2026`,
    slot: `${(i % 5) + 1}`,
    time: `${(i % 12) + 9}:00`
}));

const ITEMS_PER_PAGE = 6;
const TOTAL_PAGES = Math.ceil(mockAppointments.length / ITEMS_PER_PAGE);

const Appointments = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [copied, setCopied] = useState(false);
    const bookingLink = "https://techstore.com/book?id=store123";

    const handleCopyLink = () => {
        navigator.clipboard.writeText(bookingLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handlePageChange = (page) => {
        if (page >= 1 && page <= TOTAL_PAGES) {
            setCurrentPage(page);
        }
    };

    // Pagination logic
    const indexOfLastItem = currentPage * ITEMS_PER_PAGE;
    const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE;
    const currentItems = mockAppointments.slice(indexOfFirstItem, indexOfLastItem);

    const getPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5;
        let start = Math.max(1, currentPage - 2);
        let end = Math.min(TOTAL_PAGES, start + maxVisiblePages - 1);

        if (end === TOTAL_PAGES) {
            start = Math.max(1, end - maxVisiblePages + 1);
        }

        for (let i = start; i <= end; i++) {
            pages.push(i);
        }
        return pages;
    };

    return (
        <div className="appointments-page page-base">
            <Topbar title="Appointments" />

            <div className="appointments-content content-base">
                <div className="summary-grid">
                    {summaryData.map((item, idx) => (
                        <div key={idx} className="summary-card glass-card">
                            <div className="summary-info">
                                <div className="summary-label">
                                    <item.icon size={16} style={{ color: item.iconColor }} />
                                    <span>{item.label}</span>
                                </div>
                                <h3 className="summary-value">{item.value}</h3>
                                <span className="summary-change" style={{ color: item.color }}>{item.change || item.sub}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="booking-link-section">
                    <p>Booking Link</p>
                    <div className="link-container">
                        <input
                            readOnly
                            type="text"
                            value={bookingLink}
                            className="link-input"
                        />
                        <button className="copy-btn" onClick={handleCopyLink}>
                            {copied ? <Check size={18} /> : <Copy size={18} />}
                            <span>{copied ? 'Copied!' : 'Copy Link'}</span>
                        </button>
                    </div>
                </div>

                <div className="table-container glass-card">
                    <table className="appointments-table">
                        <thead>
                            <tr>
                                <th>Client Name</th>
                                <th>Client Phone</th>
                                <th>Client mail</th>
                                <th>Device</th>
                                <th>Repair Type</th>
                                <th>Date</th>
                                <th>Slot no</th>
                                <th>Start Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentItems.map((apt, idx) => (
                                <tr key={idx}>
                                    <td className="client-name">{apt.name}</td>
                                    <td>{apt.phone}</td>
                                    <td>{apt.email}</td>
                                    <td>{apt.device}</td>
                                    <td>{apt.type}</td>
                                    <td>{apt.date}</td>
                                    <td>{apt.slot}</td>
                                    <td>{apt.time}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="pagination">
                        <button
                            className="pager-btn previous-btn"
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            style={{ opacity: currentPage === 1 ? 0.5 : 1, cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
                        >
                            <ChevronLeft size={18} /> Previous
                        </button>

                        <div className="page-numbers">
                            {getPageNumbers()[0] > 1 && <span className="dots">...</span>}
                            {getPageNumbers().map((num) => (
                                <button
                                    key={num}
                                    className={`page-num ${currentPage === num ? 'active' : ''}`}
                                    onClick={() => handlePageChange(num)}
                                >
                                    {num}
                                </button>
                            ))}
                            {getPageNumbers()[getPageNumbers().length - 1] < TOTAL_PAGES && <span className="dots">...</span>}
                        </div>

                        <button
                            className="pager-btn"
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === TOTAL_PAGES}
                            style={{ opacity: currentPage === TOTAL_PAGES ? 0.5 : 1, cursor: currentPage === TOTAL_PAGES ? 'not-allowed' : 'pointer' }}
                        >
                            Next <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Appointments;
