import React, { useState } from 'react';
import Topbar from '../components/layout/Topbar';
import './Settings.css';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('profile');
    const [isEditing, setIsEditing] = useState(false);
    const [profileData, setProfileData] = useState({
        fullName: 'Jane D.',
        email: 'jane@gmail.com',
        storeName: 'Ubreakfix Store',
        storeAddress: '123 Main Street, New York, NY 10001'
    });

    const [tempData, setTempData] = useState({ ...profileData });

    const handleEditToggle = () => {
        if (isEditing) {
            setTempData({ ...profileData });
        }
        setIsEditing(!isEditing);
    };

    const handleSave = () => {
        setProfileData({ ...tempData });
        setIsEditing(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTempData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="settings-page page-base">
            <Topbar title="Settings" />

            <div className="settings-content content-base">
                <div className="settings-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('profile'); setIsEditing(false); }}
                    >
                        Profile
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'password' ? 'active' : ''}`}
                        onClick={() => { setActiveTab('password'); setIsEditing(false); }}
                    >
                        Password Settings
                    </button>
                </div>

                {activeTab === 'profile' && (
                    <div className="profile-view">
                        <div className="profile-image-section">
                            <p className="section-label">Profile Image</p>
                            <div className="avatar-group">
                                <img
                                    src="/profile.png"
                                    alt="Profile"
                                    className="profile-avatar"
                                />
                                <div className="profile-actions">
                                    <button
                                        className={`edit-profile-btn ${isEditing ? 'cancel' : ''}`}
                                        onClick={handleEditToggle}
                                    >
                                        {isEditing ? 'Cancel' : 'Edit Profile'}
                                    </button>
                                    {isEditing && (
                                        <button className="save-profile-btn" onClick={handleSave}>
                                            Save Changes
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="profile-info-list glass-card">
                            <div className="info-row">
                                <span className="info-label">Full Name:</span>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="fullName"
                                        value={tempData.fullName}
                                        onChange={handleChange}
                                        className="edit-input"
                                    />
                                ) : (
                                    <span className="info-value">{profileData.fullName}</span>
                                )}
                            </div>
                            <div className="info-row">
                                <span className="info-label">Email:</span>
                                {isEditing ? (
                                    <input
                                        type="email"
                                        name="email"
                                        value={tempData.email}
                                        onChange={handleChange}
                                        className="edit-input"
                                    />
                                ) : (
                                    <span className="info-value">{profileData.email}</span>
                                )}
                            </div>
                            <div className="info-row">
                                <span className="info-label">Store Name:</span>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        name="storeName"
                                        value={tempData.storeName}
                                        onChange={handleChange}
                                        className="edit-input"
                                    />
                                ) : (
                                    <span className="info-value">{profileData.storeName}</span>
                                )}
                            </div>
                            <div className="info-row">
                                <span className="info-label">Store Address:</span>
                                {isEditing ? (
                                    <textarea
                                        name="storeAddress"
                                        value={tempData.storeAddress}
                                        onChange={handleChange}
                                        className="edit-input textarea"
                                    />
                                ) : (
                                    <span className="info-value">{profileData.storeAddress}</span>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'password' && (
                    <div className="password-view">
                        <p className="empty-msg">Password settings coming soon...</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Settings;
