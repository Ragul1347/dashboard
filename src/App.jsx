// App.jsx
import React from "react";

export default function App() {
  // 📚 Real book data
  const books = [
    {
      title: "The Alchemist",
      author: "Paulo Coelho",
      img: "https://covers.openlibrary.org/b/id/8231996-L.jpg",
    },
    {
      title: "Atomic Habits",
      author: "James Clear",
      img: "https://covers.openlibrary.org/b/id/11153234-L.jpg",
    },
    {
      title: "1984",
      author: "George Orwell",
      img: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    },
    {
      title: "Harry Potter and the Sorcerer’s Stone",
      author: "J.K. Rowling",
      img: "https://covers.openlibrary.org/b/id/7984916-L.jpg",
    },
  ];

  // 📂 Categories
  const categories = [
    "Fiction",
    "Self-Help",
    "Science & Technology",
    "Fantasy",
    "Biography",
    "Comics",
  ];

  return (
    <>
      {/*  Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            📚 Online Bookstore
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#categories">
                  Categories
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#featured">
                  Featured
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Section */}
      <header className="bg-light text-dark text-center py-5">
        <div className="container">
          <h1 className="fw-bold">Welcome to Our Online Bookstore</h1>
          <p className="lead">
            Discover your next favorite read from thousands of books.
          </p>
          <button className="btn btn-primary btn-lg mt-3">Shop Now</button>
        </div>
      </header>

      {/*Categories Section */}
      <section id="categories" className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Book Categories</h2>
          <div className="row">
            {categories.map((cat, index) => (
              <div key={index} className="col-md-4 mb-4">
                <div className="card h-100 shadow-sm text-center p-3">
                  <h5 className="card-title fw-bold">{cat}</h5>
                  <p className="card-text">
                    Explore the best {cat.toLowerCase()} books.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section id="featured" className="py-5 bg-light">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Featured Books</h2>
          <div className="row">
            {books.map((book, index) => (
              <div key={index} className="col-md-3 mb-4">
                <div className="card h-100 shadow-sm">
                  <img
                    src={book.img}
                    className="card-img-top"
                    alt={book.title}
                    style={{ height: "300px", objectFit: "cover" }}
                  />
                  <div className="card-body text-center">
                    <h5 className="card-title">{book.title}</h5>
                    <p className="card-text text-muted">{book.author}</p>
                    <button className="btn btn-outline-primary">
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-3">Contact Us</h2>
          <p>Email: support@onlinebookstore.com | Phone: +91-8903857325</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3">
        <p>© 2025 Online Bookstore | All Rights Reserved</p>
      </footer>
    </>
  );
}

