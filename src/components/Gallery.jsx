import React, { useState } from 'react';

const Modal = ({ isOpen, imageSrc, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className={`modal ${isOpen ? 'active' : ''}`} onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <span className="close-modal" onClick={onClose}>&times;</span>
                <img src={imageSrc} alt="Full size" />
            </div>
        </div>
    );
};

const GalleryItem = ({ src, alt, onClick }) => {
    return (
        <div className="gallery-item" onClick={onClick}>
            <img src={src} alt={alt} />
        </div>
    );
};

const Gallery = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState('');

    const images = {
        image1: '/images/image1.png',
        image2: '/images/image2.png',
        image3: '/images/image3.png',
        image4: '/images/Image4.png'
    };

    const galleryImages = [
        { src: images.image1, alt: 'VITABLOOM Product Overview' },
        { src: images.image2, alt: 'VITABLOOM Beauty Drink Package' },
        { src: images.image3, alt: 'VITABLOOM with Natural Ingredients' },
        { src: images.image4, alt: 'VITABLOOM Collagen Support' }
    ];

    const openModal = (src) => {
        setSelectedImage(src);
        setModalOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setModalOpen(false);
        setSelectedImage('');
        document.body.style.overflow = 'auto';
    };

    return (
        <>
            <section className="gallery" id="gallery">
                <div className="container">
                    <h2 className="section-title">Product Gallery</h2>
                    <p className="section-subtitle">Discover the beauty of VITABLOOM</p>

                    <div className="gallery-grid">
                        {galleryImages.map((image, index) => (
                            <GalleryItem
                                key={index}
                                src={image.src}
                                alt={image.alt}
                                onClick={() => openModal(image.src)}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <Modal
                isOpen={modalOpen}
                imageSrc={selectedImage}
                onClose={closeModal}
            />
        </>
    );
};

export default Gallery;
