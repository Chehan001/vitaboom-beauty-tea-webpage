import React from 'react';

const IngredientItem = ({ icon, title, description }) => {
    return (
        <div className="ingredient-item">
            <h4>{icon} {title}</h4>
            <p>{description}</p>
        </div>
    );
};

const Ingredients = () => {
    const ingredientsData = [
        {
            icon: '🥬',
            title: 'Rich Beetroot',
            description: 'Powerful antioxidant support for overall wellness and vitality'
        },
        {
            icon: '🎃',
            title: 'Pumpkin Seeds',
            description: 'Rich in nutrients for hair, skin and nail health'
        },
        {
            icon: '🌿',
            title: 'Valmi',
            description: 'Traditional ingredient for natural beauty enhancement'
        },
        {
            icon: '🥄',
            title: 'Cinnamon',
            description: 'Natural support for circulation and skin health'
        }
    ];

    return (
        <section className="ingredients" id="ingredients">
            <div className="container">
                <h2 className="section-title">Premium Ingredients</h2>
                <p className="section-subtitle">Nature's finest for your beauty</p>

                <div className="ingredients-list">
                    {ingredientsData.map((ingredient, index) => (
                        <IngredientItem
                            key={index}
                            icon={ingredient.icon}
                            title={ingredient.title}
                            description={ingredient.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Ingredients;
