
import { useState } from "react";
// import { Menu, X } from "lucide-react";
import "./App.css";

const phone = "919950621022";


const products = [
  {
    id: 1,
    name: "Statuario Marble",
    category: "Italian",
    origin: "Italy",
    description: "Premium white marble with elegant grey veining, ideal for luxury interiors.",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200"
    ]
  },
  {
    id: 2,
    name: "Carrara Marble",
    category: "Italian",
    origin: "Italy",
    description: "Classic white marble with delicate grey patterns and timeless appeal.",
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200"
    ]
  },
  {
    id: 3,
    name: "Makrana White",
    category: "Indian",
    origin: "Makrana, Rajasthan",
    description: "Traditional Indian white marble known for its natural elegance.",
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200"
    ]
  },
  {
    id: 4,
    name: "Italian Grey",
    category: "Italian",
    origin: "Italy",
    description: "Sophisticated grey stone aesthetics for contemporary spaces.",
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200"
    ]
  },
  {
    id: 5,
    name: "Black Marble",
    category: "Imported",
    origin: "Imported",
    description: "Bold dark stone aesthetics for dramatic and luxurious interiors.",
    images: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200"
    ]
  },
  {
    id: 6,
    name: "Onyx Collection",
    category: "Imported",
    origin: "Imported",
    description: "Distinctive stone patterns with a beautiful decorative appearance.",
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"
    ]
  },
  {
    id: 7,
    name: "Travertine",
    category: "Imported",
    origin: "Imported",
    description: "Warm earthy tones that bring natural character to interiors.",
    images: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200"
    ]
  },
  {
    id: 8,
    name: "Beige Marble",
    category: "Indian",
    origin: "India",
    description: "Warm neutral marble aesthetics for welcoming living spaces.",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200"
    ]
  },
  {
  id: 9,
  name: "Designer Marble",
  category: "Designer",
  origin: "Special Collection",
  description: "Distinctive designs for customers seeking unique natural stone.",
  images: [
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200"
  ]
}
];


const categories = ["All", "Italian", "Indian", "Imported", "Designer"];

const galleryItems = [
  {
    name: "Elegant White",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900"
  },
  {
    name: "Italian Collection",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900"
  },
  {
    name: "Luxury Interiors",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900"
  },
  {
    name: "Natural Stone",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"
  },
  {
    name: "Beige Collection",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900"
  },
  {
    name: "Designer Spaces",
    image:"https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900"
    // image: "https://images.unsplash.com/photo-1600607687644-ce8a6c25118c?w=900"
  }
];

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
const [customerPhone, setCustomerPhone] = useState("");
const [marbleInterest, setMarbleInterest] = useState("");
const [projectDetails, setProjectDetails] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const whatsapp = (message) =>
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

  function openProduct(product) {
    setSelectedProduct(product);
    setActiveImage(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeProduct() {
    setSelectedProduct(null);
    setActiveImage(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const navigation = [
    ["Home", "home"],
    ["Collections", "collections"],
    ["Gallery", "gallery"],
    ["Our Story", "about-business"],
    ["Find Us", "location"],
    ["Enquire", "enquiry"],
    ["Contact", "contact"]
  ];
function handleEnquirySubmit(event) {
  event.preventDefault();

  const message = `
Hello Binayak Marble!

My Name: ${customerName}
My Phone: ${customerPhone}
Interested In: ${marbleInterest}
Project Requirements: ${projectDetails}

Please contact me with more details.
`;

  window.open(whatsapp(message), "_blank", "noopener,noreferrer");
}
  return (
    <>
      <header className="navbar">
        <a
          href="#home"
          className="logo"
          onClick={() => {
            closeProduct();
            setMobileMenuOpen(false);
          }}
        >
          <span className="logo-icon">B</span>
          <span>BINAYAK <small>MARBLE</small></span>
        </a>

        <button
          className="mobile-menu-button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
        >
          {/* {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />} */}
          {mobileMenuOpen ? "✕" : "☰"}
        </button>

        <nav className={mobileMenuOpen ? "mobile-nav open" : "mobile-nav"}>
          {navigation.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => {
                closeProduct();
                setMobileMenuOpen(false);
              }}
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          className="nav-button"
          href={whatsapp("Hello Binayak Marble, I would like to enquire.")}
          target="_blank"
          rel="noreferrer"
        >
          Enquire Now ↗
        </a>
      </header>

      {selectedProduct ? (
        <main className="product-detail">
          <button className="back-button" onClick={closeProduct}>
            ← Back to Collections
          </button>

          <div className="detail-layout">
            <div className="detail-gallery">
              <img
                className="detail-main-image"
                src={selectedProduct.images[activeImage]}
                alt={selectedProduct.name}
              />

              <div className="detail-thumbnails">
                {selectedProduct.images.map((image, index) => (
                  <button
                    key={image}
                    className={
                      activeImage === index
                        ? "thumbnail active"
                        : "thumbnail"
                    }
                    onClick={() => setActiveImage(index)}
                  >
                    <img
                      src={image}
                      alt={`${selectedProduct.name} view ${index + 1}`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="detail-info">
              <span className="eyebrow">
                {selectedProduct.category} COLLECTION
              </span>

              <h1>{selectedProduct.name}</h1>
              <p className="detail-origin">
                Origin: {selectedProduct.origin}
              </p>

              <div className="detail-line" />

              <p>{selectedProduct.description}</p>

              <div className="detail-note">
                <strong>Interested in this marble?</strong>
                <p>
                  Contact our team for availability, photographs and pricing.
                </p>
              </div>

              <a
                className="gold-button detail-whatsapp"
                href={whatsapp(
                  `Hello Binayak Marble! I am interested in ${selectedProduct.name}. Please share actual photos, availability and pricing.`
                )}
                target="_blank"
                rel="noreferrer"
              >
                ENQUIRE ON WHATSAPP ↗
              </a>
            </div>
          </div>
        </main>
      ) : (
        <main>
          <section className="hero" id="home">
            <div className="hero-content">
              <span className="eyebrow">
                THE BEAUTY OF NATURAL STONE
              </span>

              <h1>
                Nature's Art.
                <br />
                <span>Timeless Luxury.</span>
              </h1>

              <p>
                Discover exquisite marble collections that transform
                ordinary spaces into extraordinary experiences.
              </p>

              <div className="hero-buttons">
                <a href="#collections" className="gold-button">
                  EXPLORE COLLECTION
                </a>

                <a href="#about" className="outline-button">
                  DISCOVER US
                </a>
              </div>
            </div>

            <div className="hero-bottom">
              BINAYAK MARBLE · TUKDA ROAD
            </div>
          </section>

<section className="marble-showcase">
  <div className="showcase-heading">
    <span className="eyebrow">THE WORLD OF NATURAL STONE</span>
    <h2>Discover Timeless Beauty.</h2>
  </div>

  <div className="showcase-track">
    {[
      {
        name: "Italian Marble",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700"
      },
      {
        name: "Indian Marble",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700"
      },
      {
        name: "Designer Collection",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700"
      },
      {
        name: "Premium Stone",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700"
      }
    ].map((item) => (
      <a
        href="#collections"
        className="showcase-item"
        key={item.name}
      >
        <img src={item.image} alt={item.name} />
        <div className="showcase-overlay">
          <h3>{item.name}</h3>
          <span>EXPLORE ↗</span>
        </div>
      </a>
    ))}
  </div>
</section>

          <section className="intro" id="about">
            <span className="eyebrow">
              WELCOME TO BINAYAK MARBLE
            </span>

            <h2>Every Stone Has a Story.</h2>

            <p>
              Discover the beauty of natural stone and elegant marble
              collections for your dream spaces.
            </p>
          </section>

          <section className="collections" id="collections">
            <div className="section-heading">
              <div>
                <span className="eyebrow">DISCOVER OUR RANGE</span>
                <h2>Our Marble Collection</h2>
              </div>

              <p>Find the perfect stone for your dream space.</p>
            </div>

            <div className="category-filters">
              {categories.map((category) => (
                <button
                  key={category}
                  className={
                    activeCategory === category
                      ? "filter active"
                      : "filter"
                  }
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="product-grid">
              {filteredProducts.map((product, index) => (
                <article
                  className="product-card"
                  key={product.id}
                  onClick={() => openProduct(product)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openProduct(product);
                    }
                  }}
                >
                  <div className="product-image">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                    />

                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  
<div className="product-info">
  <div>
    <span className="eyebrow">{product.category} COLLECTION</span>
    <h3>{product.name}</h3>
    <p>{product.description}</p>
    <small className="origin">{product.origin}</small>
  </div>

  <span className="product-arrow">↗</span>
</div>

<div className="product-actions">
  <button
    className="view-product"
    onClick={(event) => {
      event.stopPropagation();
      openProduct(product);
    }}
  >
    VIEW DETAILS ↗
  </button>

  <a
    className="product-whatsapp"
    href={whatsapp(
      `Hello Binayak Marble, I am interested in ${product.name}. Please share actual photographs and pricing.`
    )}
    target="_blank"
    rel="noreferrer"
    onClick={(event) => event.stopPropagation()}
  >
    WHATSAPP ENQUIRY
  </a>
</div>
                </article>
              ))}
            </div>
          </section>

<section className="why-us">
  <div className="why-heading">
    <span className="eyebrow">THE BINAYAK DIFFERENCE</span>
    <h2>Why Choose Binayak Marble?</h2>
    <p>Discover quality, elegance and personal attention in every selection.</p>
  </div>

  <div className="why-grid">
    <div className="why-card">
      <span>01</span>
      <h3>Since 1995</h3>
      <p>Built on years of experience and a passion for natural stone.</p>
    </div>

    <div className="why-card">
      <span>02</span>
      <h3>Beautiful Collections</h3>
      <p>Explore a variety of marble styles for different spaces.</p>
    </div>

    <div className="why-card">
      <span>03</span>
      <h3>Personal Assistance</h3>
      <p>Get help choosing the right marble for your project.</p>
    </div>

    <div className="why-card">
      <span>04</span>
      <h3>Visit Our Showroom</h3>
      <p>Explore our collections at Tukda Road, Kishangarh.</p>
    </div>
  </div>
</section>

          <section className="banner">
            <span className="eyebrow">CRAFTED BY NATURE</span>

            <h2>
              Bring Home the Beauty
              <br />
              of Natural Stone.
            </h2>

            <a
              href={whatsapp(
                "Hello Binayak Marble, please share your marble catalogue."
              )}
              className="gold-button"
              target="_blank"
              rel="noreferrer"
            >
              REQUEST CATALOGUE ↗
            </a>
          </section>

          <section className="gallery-section" id="gallery">
            <div className="gallery-heading">
              <span className="eyebrow">NATURAL BEAUTY</span>
              <h2>Explore Our Gallery</h2>
              <p>
                A glimpse into the elegance of natural stone.
              </p>
            </div>

            <div className="gallery-grid">
              {galleryItems.map((item) => (
                <div className="gallery-item" key={item.name}>
                  <img src={item.image} alt={item.name} />

                  <div className="gallery-overlay">
                    <h3>{item.name}</h3>

                    <a
                      href={whatsapp(
                        `Hello Binayak Marble, I am interested in ${item.name}. Please share more details.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Enquire ↗
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ABOUT BINAYAK MARBLE */}

          <section className="about-premium" id="about-business">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"
                alt="Elegant marble interior"
              />

              <div className="about-year">
                <strong>1995</strong>
                <span>OUR JOURNEY BEGAN</span>
              </div>
            </div>

            <div className="about-content">
              <span className="eyebrow">
                OUR STORY · SINCE 1995
              </span>

              <h2>
                A Legacy of
                <br />
                <span>Elegance & Trust.</span>
              </h2>

              <p>
                Since 1995, Binayak Marble has been dedicated to bringing
                the timeless beauty of natural stone to beautiful spaces.
                Our journey is built on a passion for marble, quality
                and customer satisfaction.
              </p>

              <p>
                From elegant marble designs to distinctive natural stone
                collections, we aim to help customers find the perfect
                stone for their dream homes and spaces.
              </p>

              <div className="about-highlight">
                <strong>30+</strong>
                <span>Years of Heritage</span>
              </div>

              <a
                href={whatsapp(
                  "Hello Binayak Marble, I would like to know more about your collections."
                )}
                target="_blank"
                rel="noreferrer"
                className="gold-button"
              >
                CONNECT WITH US ↗
              </a>
            </div>
          </section>

          {/* SHOWROOM LOCATION */}

          <section className="location-section" id="location">
            <div className="location-content">
              <span className="eyebrow">
                VISIT OUR SHOWROOM
              </span>

              <h2>We'd Love to Welcome You.</h2>

              <p>
                Visit Binayak Marble and explore our marble collections
                in person.
              </p>

              <div className="location-address">
                <strong>BINAYAK MARBLE</strong>

                <p>
                  Located inside Tukda Road, near Makrana Choraha.
                </p>

                <p>Kishangarh, Rajasthan, India</p>
              </div>

              <a
                className="gold-button"
                href="https://www.google.com/maps/search/?api=1&query=Makrana+Choraha%2C+Tukda+Road%2C+Kishangarh%2C+Rajasthan"
                target="_blank"
                rel="noreferrer"
              >
                GET DIRECTIONS ↗
              </a>
            </div>

            <div className="location-map">
              <iframe
                title="Binayak Marble showroom area"
                src="https://maps.google.com/maps?q=Makrana%20Choraha%2C%20Kishangarh%2C%20Rajasthan&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </section>


<section className="testimonials">
  <div className="testimonial-heading">
    <span className="eyebrow">YOUR EXPERIENCE MATTERS</span>
    <h2>Our Customers, Our Pride.</h2>
    <p>
      Every space tells a story. We would love to hear
      about your experience with Binayak Marble.
    </p>
  </div>

  <div className="testimonial-content">
    <div className="testimonial-quote">“</div>

    <h3>Have You Visited Binayak Marble?</h3>

    <p>
      Your feedback helps us serve our customers better
      and continue improving our marble collections.
    </p>

    <a
      href={whatsapp(
        "Hello Binayak Marble! I would like to share my feedback about my experience."
      )}
      target="_blank"
      rel="noreferrer"
      className="gold-button"
    >
      SHARE YOUR EXPERIENCE ↗
    </a>
  </div>
</section>

<section className="enquiry-section" id="enquiry">
  <div className="enquiry-heading">
    <span className="eyebrow">LET'S PLAN YOUR SPACE</span>
    <h2>Tell Us What You're Looking For.</h2>
    <p>Share your requirements and our team will connect with you.</p>
  </div>

  <form className="enquiry-form" onSubmit={handleEnquirySubmit}>
    <div className="form-group">
      <label>Your Name *</label>
      <input
        type="text"
        placeholder="Enter your name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        required
      />
    </div>

    <div className="form-group">
      <label>Phone Number *</label>
      <input
        type="tel"
        placeholder="Enter your phone number"
        value={customerPhone}
        onChange={(e) => setCustomerPhone(e.target.value)}
        required
      />
    </div>

    <div className="form-group">
      <label>Marble Interested In *</label>
      <select
        value={marbleInterest}
        onChange={(e) => setMarbleInterest(e.target.value)}
        required
      >
        <option value="">Select marble type</option>
        <option value="Italian Marble">Italian Marble</option>
        <option value="Indian Marble">Indian Marble</option>
        <option value="Imported Marble">Imported Marble</option>
        <option value="Designer Marble">Designer Marble</option>
        <option value="Onyx">Onyx</option>
        <option value="Travertine">Travertine</option>
        <option value="Other">Other</option>
      </select>
    </div>

    <div className="form-group">
      <label>Project Requirements *</label>
      <textarea
        rows="5"
        placeholder="Tell us about your project..."
        value={projectDetails}
        onChange={(e) => setProjectDetails(e.target.value)}
        required
      />
    </div>

    <button type="submit" className="gold-button enquiry-submit">
      SEND ENQUIRY ON WHATSAPP ↗
    </button>

    <p className="form-note">
      Your enquiry will be sent directly to Binayak Marble via WhatsApp.
    </p>
  </form>
</section>

          {/* CONTACT */}

          <section className="contact" id="contact">
            <span className="eyebrow">GET IN TOUCH</span>

            <h2>Let's Create Something Beautiful.</h2>

            <p>
              Visit our showroom or connect with us directly.
            </p>

            <div className="contact-details">
              <div>
                <span>SHOWROOM</span>
                <h3>Tukda Road</h3>
              </div>

              <div>
                <span>WHATSAPP</span>
                <h3>+91 99506 21022</h3>
              </div>
            </div>

            <a
              href={whatsapp(
                "Hello Binayak Marble, I would like to know more about your products."
              )}
              className="gold-button"
              target="_blank"
              rel="noreferrer"
            >
              CHAT WITH US ON WHATSAPP ↗
            </a>
          </section>
        </main>
      )}

      {/* FOOTER */}

      <footer>
        <div className="footer-logo">
          BINAYAK MARBLE
        </div>

        <p>Elegance in Every Stone.</p>

        <p>
          © 2026 Binayak Marble. All Rights Reserved.
        </p>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}

      <a
        className="whatsapp-float"
        href={whatsapp(
          "Hello Binayak Marble, I am interested in your marble collection."
        )}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Binayak Marble on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <svg
          viewBox="0 0 32 32"
          width="30"
          height="30"
          fill="currentColor"
        >
          <path d="M16 .5A15.5 15.5 0 0 0 2.6 23.8L.5 31.5l7.9-2.1A15.5 15.5 0 1 0 16 .5zm0 28.3a12.8 12.8 0 0 1-6.5-1.8l-.5-.3-4.7 1.2 1.2-4.6-.3-.5A12.8 12.8 0 1 1 16 28.8zm7-9.6c-.4-.2-2.2-1.1-2.6-1.2-.3-.1-.6-.2-.8.2-.3.4-1 1.2-1.2 1.5-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7c.2-.2.2-.4.4-.6.1-.2 0-.5 0-.7l-1.2-2.8c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 3s1.2 3.5 1.4 3.8c.2.3 2.4 3.7 5.8 5.2.8.4 1.5.6 2 .7.9.3 1.7.2 2.3.1.7-.1 2.2-.9 2.5-1.7.3-.8.3-1.5.2-1.7-.1-.2-.4-.3-.8-.5z" />
        </svg>
      </a>
    </>
  );
}

export default App;
