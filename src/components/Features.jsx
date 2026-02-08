import React from 'react';

const FeatureCard = ({ icon, title, description }) => {
    return (
        <div className="feature-card">
            <div className="feature-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
};

const Features = () => {
    const featuresData = [
        {
            icon: '📦',
            title: 'Convenient Sachets',
            description: '20 easy-to-use sachets for daily beauty ritual. Perfect for on-the-go lifestyle.'
        },
        {
            icon: '🌱',
            title: 'Natural Ingredients',
            description: 'Made with beetroot, pumpkin seeds, valmi, and cinnamon for optimal wellness.'
        },
        {
            icon: '🎯',
            title: 'Collagen Support',
            description: 'Specially formulated to support your body\'s natural collagen production.'
        },
        {
            icon: '⏰',
            title: 'Daily Ritual',
            description: 'Best taken in the morning or early afternoon for consistency and optimal results.'
        }
    ];

    return (
        <section className="features container" id="features">
            <h2 className="section-title">Key Benefits</h2>
            <p className="section-subtitle">What makes VITABLOOM special</p>

            <div className="features-grid">
                {featuresData.map((feature, index) => (
                    <FeatureCard
                        key={index}
                        icon={feature.icon}
                        title={feature.title}
                        description={feature.description}
                    />
                ))}
            </div>
        </section>
    );
};

export default Features;
