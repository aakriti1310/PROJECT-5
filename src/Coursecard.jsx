import React, { Component } from 'react';

export default class CourseCard extends Component {
  render() {
    const { data, removeCourse, onBuy } = this.props;

    // Default category to Programming if not specified
    const category = data.category || "Programming";

    // Split topics by comma to render individual tags
    const topicList = data.topics
      ? data.topics.split(',').map(t => t.trim()).filter(Boolean)
      : [];

    return (
      <div className="card" data-category={category}>
        <div className="card-badge-container">
          <span className="category-badge" data-category={category}>
            {category}
          </span>
        </div>

        <div className="course-image-container">
          <img
            src={data.img}
            alt={data.name}
            className="course-img"
          />
        </div>

        <div className="card-info">
          <h2 className="course-title">{data.name}</h2>
          
          <div className="course-meta">
            <span className="meta-item duration-meta" title="Course Duration">
              <span className="meta-icon">⏳</span> {data.duration}
            </span>
            <span className="meta-item price-meta" title="Price">
              {data.price}
            </span>
          </div>

          <div className="card-details-section">
            <p className="course-desc">
              <strong>Description:</strong>
              <span>{data.description}</span>
            </p>

            {topicList.length > 0 && (
              <div className="course-topics">
                <strong>Topics:</strong>
                <div className="topic-tags">
                  {topicList.map((topic, index) => (
                    <span key={index} className="topic-tag">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="card-actions">
          <a
            href={data.link}
            target="_blank"
            rel="noreferrer"
            className="product-link-btn"
          >
            Visit Course <span className="arrow-icon">↗</span>
          </a>

          <div className="card-button-row">
            <button className="buy-btn" onClick={() => onBuy(data)}>
              Buy Now
            </button>
            <button className="remove-btn" onClick={removeCourse} aria-label="Remove course">
              Remove
            </button>
          </div>
        </div>
      </div>
    );
  }
}