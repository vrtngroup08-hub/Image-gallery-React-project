import React from 'react';



function ImageCard({ url, title, description, category, likes, onClick }) {
  return (
    <div className="image-card" onClick={onClick} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') onClick(); }}>
      <div className="card-image-wrapper">
        <img 
          src={url} 
          alt={title} 
          className="card-image"
          loading="lazy"
        />
        {category && <span className="card-category-badge">{category}</span>}
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        <div className="card-footer">
          <span className="card-likes">
            <svg className="like-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            {likes}
          </span>
          <button className="view-detail-btn" aria-label={`View details of ${title}`}>
            Explore
          </button>
        </div>
      </div>
    </div>
  );
}

export default ImageCard;
