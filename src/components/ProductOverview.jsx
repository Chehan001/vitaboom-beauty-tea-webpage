import React from 'react';

const OverviewCard = ({ icon, title, description }) => {
    return (
        <div className="overview-card">
            <div className="feature-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
};

const ProductOverview = () => {
    const overviewData = [
        {
            icon: '✨',
            title: 'Skin Radiance Support',
            description: 'Supports a glowing complexion with powerful antioxidants and natural ingredients that nourish your skin from within.'
        },
        {
            icon: '💇',
            title: 'Hair Strength & Shine',
            description: 'Helps improve hair strength and shine with essential nutrients that promote healthy, lustrous locks.'
        },
        {
            icon: '💅',
            title: 'Nail Care Support',
            description: 'Supports stronger, healthier nails with vital nutrients that promote nail growth and strength.'
        },
        {
            icon: '🌿',
            title: 'Antioxidant-Rich Beetroot',
            description: 'Packed with rich beetroot that boosts overall wellness and vitality while providing natural antioxidant support.'
        }
    ];

    return (
        <section className="product-overview container" id="about">
            <h2 className="section-title">Powerful Natural Ingredients</h2>
            <p className="section-subtitle">Enriched with nature's best for your inner glow</p>

            <div className="overview-grid">
                {overviewData.map((item, index) => (
                    <OverviewCard
                        key={index}
                        icon={item.icon}
                        title={item.title}
                        description={item.description}
                    />
                ))}
            </div>
        </section>
    );
};

export default ProductOverview;
