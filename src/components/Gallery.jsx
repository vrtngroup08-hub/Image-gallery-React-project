import React, { useState } from 'react';
import ImageCard from './ImageCard';

const INITIAL_IMAGES = [
    {
        id: 1,
        url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=80',
        title: 'Cosmic Nebula',
        description: 'A spectacular stellar nursery glowing with rich interstellar dust and gas clouds in deep space.',
        category: 'Space',
        likes: 124,
        date: '2026-05-18'
    },
    {
        id: 2,
        url: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80',
        title: 'Cyberpunk Code Alley',
        description: 'Neon-drenched backstreets blending futuristic technology with urban grit under infinite rain.',
        category: 'Tech',
        likes: 256,
        date: '2026-06-02'
    },
    {
        id: 3,
        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        title: 'Yosemite Sunrise',
        description: 'Golden morning light breaking over the majestic cliffs and valleys of Yosemite National Park.',
        category: 'Nature',
        likes: 89,
        date: '2026-04-12'
    },
    {
        id: 4,
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
        title: 'Modernist Retreat',
        description: 'A sleek, minimalist concrete and glass structure blending into its natural forest surroundings.',
        category: 'Architecture',
        likes: 142,
        date: '2026-07-20'
    },
    {
        id: 5,
        url: 'https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?auto=format&fit=crop&w=800&q=80',
        title: 'Tokyo Streetlights',
        description: 'Vibrant neon billboards and high-speed motion of traffic in the heart of Shibuya, Tokyo.',
        category: 'Tech',
        likes: 312,
        date: '2026-07-01'
    },
    {
        id: 6,
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        title: 'Tropical Sunset',
        description: 'Warm breeze and crystal clear waters painting a serene canvas of orange and violet gradients.',
        category: 'Nature',
        likes: 198,
        date: '2026-06-15'
    },
    {
        id: 7,
        url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
        title: 'Saguaro Dusk',
        description: 'Towering cacti silhouetted against a brilliant pink and twilight sky in the Sonoran Desert.',
        category: 'Nature',
        likes: 76,
        date: '2026-03-30'
    },
    {
        id: 8,
        url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
        title: 'Mystical Pine Forest',
        description: 'Towering pine trees enveloped by soft morning mist, offering a quiet, scenic path.',
        category: 'Nature',
        likes: 115,
        date: '2026-05-25'
    }
];

function Gallery() {
    const [images, setImages] = useState(INITIAL_IMAGES);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [activeModalImage, setActiveModalImage] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);

    // Form state
    const [newTitle, setNewTitle] = useState('');
    const [newUrl, setNewUrl] = useState('');
    const [newDesc, setNewDesc] = useState('');
    const [newCategory, setNewCategory] = useState('Nature');

    // Derive unique categories from array for filtering
    const categories = ['All', ...new Set(images.map((img) => img.category))];

    // Filter images based on search query and active category option
    const filteredImages = images.filter((img) => {
        const matchesCategory = selectedCategory === 'All' || img.category === selectedCategory;
        const matchesSearch =
            img.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            img.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Handle form submission to add new image object inside parent list state
    const handleAddImage = (e) => {
        e.preventDefault();
        if (!newTitle.trim() || !newUrl.trim() || !newDesc.trim()) {
            alert('Please fill out all fields with valid data.');
            return;
        }

        const imageToAdd = {
            id: Date.now(),
            title: newTitle,
            url: newUrl,
            description: newDesc,
            category: newCategory,
            likes: 0,
            date: new Date().toISOString().split('T')[0]
        };

        setImages([imageToAdd, ...images]);
        setNewTitle('');
        setNewUrl('');
        setNewDesc('');
        setShowAddForm(false);
    };

    return (
        <>
            <div className="gallery-container">
                {/* Controls Section */}
                <header className="gallery-header">
                    <span className="gallery-tagline">Visual Inspiration Showcase</span>
                    <h2 className="gallery-main-title">Dynamic Image Workspace</h2>
                    <p className="gallery-subtitle">
                        A carefully curated space featuring breathtaking art, modern architecture, and scenic landscapes. Modify, search, or add images on the fly.
                    </p>

                    <div className="controls-row">
                        {/* Search Input */}
                        <div className="search-wrapper">
                            <span className="search-icon">🔍</span>
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Search images, descriptions..."
                                value={searchQuery}
                                aria-label="Search images"
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            {searchQuery && (
                                <button
                                    className="clear-search"
                                    onClick={() => setSearchQuery('')}
                                    aria-label="Clear Search"
                                >
                                    ✕
                                </button>
                            )}
                        </div>

                        {/* Quick Actions */}
                        <button
                            className={`toggle-add-btn ${showAddForm ? 'active' : ''}`}
                            onClick={() => setShowAddForm(!showAddForm)}
                            aria-expanded={showAddForm}
                        >
                            {showAddForm ? '✕ Close Form' : '＋ Add New Image'}
                        </button>
                    </div>

                    {/* Collapsible glassmorphism form drawer for adding images */}
                    {showAddForm && (
                        <form className="add-image-form" onSubmit={handleAddImage}>
                            <h3 className="form-title">Add Image to Data Array</h3>
                            <p className="form-summary">
                                Directly pushes a new metadata object into parent component's state, instantly visualising the dynamic rendering cycle.
                            </p>

                            <div className="form-grid">
                                <div className="form-group">
                                    <label htmlFor="image-title">Title</label>
                                    <input
                                        id="image-title"
                                        type="text"
                                        placeholder="e.g. Cyber Punk Cityscape"
                                        value={newTitle}
                                        onChange={(e) => setNewTitle(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="image-url">Image URL</label>
                                    <input
                                        id="image-url"
                                        type="url"
                                        placeholder="e.g. https://images.unsplash.com/... or relative path"
                                        value={newUrl}
                                        onChange={(e) => setNewUrl(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="image-category">Category</label>
                                    <select
                                        id="image-category"
                                        value={newCategory}
                                        onChange={(e) => setNewCategory(e.target.value)}
                                    >
                                        <option value="Nature">Nature</option>
                                        <option value="Tech">Tech</option>
                                        <option value="Space">Space</option>
                                        <option value="Architecture">Architecture</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="form-group full-width">
                                    <label htmlFor="image-desc">Description</label>
                                    <textarea
                                        id="image-desc"
                                        placeholder="Provide a vivid description of your image..."
                                        rows={2}
                                        value={newDesc}
                                        onChange={(e) => setNewDesc(e.target.value)}
                                        required
                                    ></textarea>
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="button" className="btn-cancel" onClick={() => setShowAddForm(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn-submit">
                                    Push To Array
                                </button>
                            </div>
                        </form>
                    )}

                    {/* Category Badges Filter list */}
                    <div className="categories-filter-bar">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className={`category-chip ${selectedCategory === cat ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </header>

                {/* Dynamic Image Grid */}
                {filteredImages.length > 0 ? (
                    <div className="images-grid">
                        {filteredImages.map((img) => (
                            <ImageCard
                                key={img.id}
                                url={img.url}
                                title={img.title}
                                description={img.description}
                                category={img.category}
                                likes={img.likes}
                                onClick={() => setActiveModalImage(img)}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <div className="empty-state-icon">🖼️</div>
                        <h3>No results matching your query</h3>
                        <p>Try searching for another keyword or select a different category badge.</p>
                        <button
                            className="reset-filters-btn"
                            onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                        >
                            Reset Filters
                        </button>
                    </div>
                )}
            </div>

            {/* Detail Modal View */}
            {activeModalImage && (
                <div className="modal-backdrop" onClick={() => setActiveModalImage(null)}>
                    <div className="modal-wrapper" onClick={(e) => e.stopPropagation()}>
                        <button
                            className="modal-close-btn"
                            onClick={() => setActiveModalImage(null)}
                            aria-label="Close details"
                        >
                            ✕
                        </button>

                        <div className="modal-content-split">
                            <div className="modal-media-pane">
                                <img src={activeModalImage.url} alt={activeModalImage.title} />
                            </div>

                            <div className="modal-details-pane">
                                <div className="modal-meta-header">
                                    <span className="modal-badge">{activeModalImage.category}</span>
                                    <span className="modal-date">Captured on: {activeModalImage.date || 'Recent'}</span>
                                </div>

                                <h3 className="modal-title">{activeModalImage.title}</h3>
                                <p className="modal-description">{activeModalImage.description}</p>

                                <div className="modal-stats">
                                    <div className="modal-stat-box">
                                        <span className="stat-label">Total likes</span>
                                        <strong className="stat-val">❤️ {activeModalImage.likes}</strong>
                                    </div>
                                    <div className="modal-stat-box">
                                        <span className="stat-label">Resolution</span>
                                        <strong className="stat-val">Ultra HD</strong>
                                    </div>
                                </div>

                                <div className="modal-footer-actions">
                                    <button
                                        className="modal-action-btn primary"
                                        onClick={() => {
                                            // Simulating a like increments or downloads
                                            setImages(images.map(img =>
                                                img.id === activeModalImage.id
                                                    ? { ...img, likes: img.likes + 1 }
                                                    : img
                                            ));
                                            setActiveModalImage({
                                                ...activeModalImage,
                                                likes: activeModalImage.likes + 1
                                            });
                                        }}
                                    >
                                        ♥ Like Image
                                    </button>
                                    <a
                                        href={activeModalImage.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="modal-action-btn secondary"
                                    >
                                        Open Source ↗
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default Gallery;
