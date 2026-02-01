import React from 'react';
import '../styles/account.css';

const Account = () => {
    const userProfile = {
        name: 'Nabil',
        email: 'nabilkamran2909@gmail.com',
        description: 'Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquuyam Erat, Sed Diam'
    };

    // Generate random image from Picsum with random ID
    const randomImageUrl = `https://picsum.photos/200/200?random=${Math.random()}`;

    return (
        <div className="account-container">
            <div className="account-card">
                <h2>Account Settings</h2>
                <div className="profile-section">
                    <div className="profile-avatar">
                        <img src={randomImageUrl} alt="Profile" />
                    </div>
                    <div className="profile-info">
                        <h3>{userProfile.name}</h3>
                        <p className="email">{userProfile.email}</p>
                    </div>
                </div>
                <div className="profile-description">
                    <p>{userProfile.description}</p>
                </div>
                <div className="divider divider-dashed "></div>
            </div>
        </div>
    );
};

export default Account;