import React, { Component } from 'react';
import './App.css';
import CourseCard from './Coursecard';
import PaymentModal from './PaymentModal';
import heroImg from './assets/hero.png';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';

export default class App extends Component {
  constructor() {
    super();

    this.state = {
      courses: [
        {
          id: 1,
          name: "Data Structure and Algorithm",
          category: "Programming",
          duration: "40 hrs",
          price: "Rs.2500",
          img: heroImg,
          description: "Learn fundamental DSA concepts and master problem-solving skills for technical interviews.",
          topics: "Arrays, Linked List, Trees, Graphs, DP",
          link: "https://www.geeksforgeeks.org"
        },
        {
          id: 2,
          name: "React JS",
          category: "Web Development",
          duration: "40 hrs",
          price: "Rs.2200",
          img: reactLogo,
          description: "Build interactive modern user interfaces using components, state, hooks, and routing.",
          topics: "JSX, Components, Hooks, Context, Redux",
          link: "https://react.dev"
        },
        {
          id: 3,
          name: "Java Programming",
          category: "Programming",
          duration: "30 hrs",
          price: "Rs.1800",
          img: viteLogo,
          description: "Master object-oriented programming concepts and library APIs in Java.",
          topics: "OOP, Collections, Exceptions, Multithreading",
          link: "https://www.oracle.com/java/"
        }
      ],

      // Form state
      newCourse: "",
      newDuration: "",
      newPrice: "",
      newCategory: "Programming",
      newDescription: "",
      newTopics: "",
      newLink: "",

      // Category filter state
      selectedCategory: "All",

      // Layout & Navigation state
      currentPage: "catalog", // "catalog" or "add-course"

      // Modal state
      activePaymentCourse: null
    };
  }

  addCourse = () => {
    const { 
      newCourse, 
      newDuration, 
      newPrice, 
      newCategory, 
      newDescription, 
      newTopics, 
      newLink, 
      courses 
    } = this.state;

    if (!newCourse.trim() || !newDuration.trim() || !newPrice.trim()) {
      alert("Please enter course name, duration, and price.");
      return;
    }

    // Assign appropriate placeholder image based on category
    let categoryImage = heroImg;
    if (newCategory === "Web Development") {
      categoryImage = reactLogo;
    } else if (newCategory === "AI / ML" || newCategory === "Data Science") {
      categoryImage = viteLogo;
    }

    const course = {
      id: Date.now(),
      name: newCourse.trim(),
      category: newCategory,
      duration: newDuration.trim(),
      price: newPrice.trim(),
      img: categoryImage,
      description: newDescription.trim() || "No description provided.",
      topics: newTopics.trim() || "Custom Topics",
      link: newLink.trim() || "https://google.com"
    };

    this.setState({
      courses: [...courses, course],
      newCourse: "",
      newDuration: "",
      newPrice: "",
      newCategory: "Programming",
      newDescription: "",
      newTopics: "",
      newLink: "",
      currentPage: "catalog" // Navigate back to catalog view to see the new course
    });
  };

  removeCourse = (id) => {
    this.setState((prevState) => ({
      courses: prevState.courses.filter((course) => course.id !== id)
    }));
  };

  handleBuyClick = (course) => {
    this.setState({ activePaymentCourse: course });
  };

  handleCloseModal = () => {
    this.setState({ activePaymentCourse: null });
  };

  render() {
    const categories = ["All", "Programming", "Web Development", "AI / ML", "Data Science"];
    const { courses, selectedCategory, activePaymentCourse, currentPage } = this.state;

    const filteredCourses = selectedCategory === "All"
      ? courses
      : courses.filter(course => course.category === selectedCategory);

    return (
      <div className="app">
        <header className="header-bar">
          <div className="header-logo">
            <h1>Course Catalog</h1>
          </div>
          <div className="student-badge">
            <span className="badge-dot"></span>
            <span className="badge-name">AKRITI MISHRA</span>
            <span className="badge-divider">|</span>
            <span className="badge-id">2500032342</span>
          </div>
        </header>

        {/* Top Navigation Bar */}
        <nav className="top-nav">
          <button 
            className={`nav-tab ${currentPage === 'catalog' ? 'active' : ''}`}
            onClick={() => this.setState({ currentPage: 'catalog' })}
          >
            <span className="nav-icon">📚</span> View Catalog
          </button>
          <button 
            className={`nav-tab ${currentPage === 'add-course' ? 'active' : ''}`}
            onClick={() => this.setState({ currentPage: 'add-course' })}
          >
            <span className="nav-icon">➕</span> Add Course
          </button>
        </nav>

        {currentPage === 'catalog' ? (
          <div className="container">
            <aside className="sidebar">
              <div className="sidebar-section">
                <h3>Categories</h3>
                
                <ul className="category-list">
                  {categories.map((cat) => (
                    <li 
                      key={cat} 
                      className={selectedCategory === cat ? 'active' : ''}
                      onClick={() => this.setState({ selectedCategory: cat })}
                    >
                      <span className="cat-bullet" data-category={cat}></span>
                      {cat}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <main className="section">
              <div className="section-header">
                <h2>Showing: {selectedCategory} ({filteredCourses.length})</h2>
              </div>
              {filteredCourses.length > 0 ? (
                <div className="course-grid">
                  {filteredCourses.map((course) => (
                    <CourseCard
                      key={course.id}
                      data={course}
                      removeCourse={() => this.removeCourse(course.id)}
                      onBuy={this.handleBuyClick}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">📂</div>
                  <h3>No courses found</h3>
                  <p>No courses are available in the "{selectedCategory}" category yet.</p>
                </div>
              )}
            </main>
          </div>
        ) : (
          /* Add Course Form Page */
          <div className="container">
            <main className="section full-width-page">
              <div className="form-page-container">
                <div className="form-header">
                  <h2>Create New Course</h2>
                  <p>Input the course credentials to add a new course to the dashboard.</p>
                </div>

                <div className="add-course-form-page">
                  <div className="form-grid">
                    <div className="input-group">
                      <label>Course Name *</label>
                      <input
                        type="text"
                        placeholder="e.g. Master React JS"
                        value={this.state.newCourse}
                        onChange={(e) => this.setState({ newCourse: e.target.value })}
                      />
                    </div>

                    <div className="input-group">
                      <label>Duration *</label>
                      <input
                        type="text"
                        placeholder="e.g. 40 hrs"
                        value={this.state.newDuration}
                        onChange={(e) => this.setState({ newDuration: e.target.value })}
                      />
                    </div>

                    <div className="input-group">
                      <label>Price *</label>
                      <input
                        type="text"
                        placeholder="e.g. Rs.2500"
                        value={this.state.newPrice}
                        onChange={(e) => this.setState({ newPrice: e.target.value })}
                      />
                    </div>

                    <div className="input-group">
                      <label>Category</label>
                      <select
                        value={this.state.newCategory}
                        onChange={(e) => this.setState({ newCategory: e.target.value })}
                      >
                        <option value="Programming">Programming</option>
                        <option value="Web Development">Web Development</option>
                        <option value="AI / ML">AI / ML</option>
                        <option value="Data Science">Data Science</option>
                      </select>
                    </div>
                  </div>

                  <div className="input-group">
                    <label>Description</label>
                    <textarea
                      placeholder="Enter a brief description explaining course objectives..."
                      rows="3"
                      value={this.state.newDescription}
                      onChange={(e) => this.setState({ newDescription: e.target.value })}
                    />
                  </div>

                  <div className="form-grid-half">
                    <div className="input-group">
                      <label>Topics (comma separated)</label>
                      <input
                        type="text"
                        placeholder="e.g. JSX, State, Hooks"
                        value={this.state.newTopics}
                        onChange={(e) => this.setState({ newTopics: e.target.value })}
                      />
                    </div>

                    <div className="input-group">
                      <label>Product Link</label>
                      <input
                        type="url"
                        placeholder="https://example.com/course"
                        value={this.state.newLink}
                        onChange={(e) => this.setState({ newLink: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-actions">
                    <button className="add-course-btn-submit" onClick={this.addCourse}>
                      Create Course
                    </button>
                    <button 
                      className="add-course-btn-cancel" 
                      onClick={() => this.setState({ currentPage: 'catalog' })}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </main>
          </div>
        )}

        <footer className="footer">
          <p>© 2026. All rights reserved. Course Catalog Dashboard.</p>
        </footer>

        {activePaymentCourse && (
          <PaymentModal
            course={activePaymentCourse}
            onClose={this.handleCloseModal}
          />
        )}
      </div>
    );
  }
}