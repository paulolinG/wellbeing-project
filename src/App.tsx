import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { travelMemories, ALL_CATEGORIES } from './journalData';
import type { JournalEntry, Category } from './journalData';
import './App.css';

// Sub-component for the 1-second auto-scrolling grid thumbnails
function AutoCarousel({ images }: { images: string[] }) {

  const AUTOSCROLL_TIMER_MS = 3000;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, AUTOSCROLL_TIMER_MS); 
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="auto-carousel">
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={images[index]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        />
      </AnimatePresence>
    </div>
  );
}

type Page = 'home' | 'about';

function AboutPage() {
  return (
    <motion.div
      className="about-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.4 }}
    >
      <h2>About This Project</h2>
      <p>
        This project is a digital photo journal built to document the
        major aspects of my life that support my mental health.
      </p>
      <p>
        Each entry is a snapshot of a fond memory. The idea is that by preserving these moments, 
        I can revisit them and remember what they felt like.
      </p>
      <hr className="about-divider" />
      <h2>About Me</h2>
      <p>
        I'm a university student at UBC studying computer engineering. I'm passionate about 
        developing software applications, and I felt that a website was the perfect medium for me to 
        document my experiences inside a photo journal.
      </p>
    </motion.div>
  );
}

function App() {
  const [page, setPage] = useState<Page>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const filteredEntries = selectedCategory === 'All'
    ? travelMemories
    : travelMemories.filter(e => e.category === selectedCategory);

  // Function to manually click arrows in the popup
  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = carouselRef.current.clientWidth;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div>
      <header className="header">
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          PAULO'S PHOTO JOURNAL
        </motion.h1>
        <p>A digital photo journal representing what wellbeing means to me</p>
      </header>

      <nav className="nav">
        <button className={page === 'home' ? 'active' : ''} onClick={() => setPage('home')}>Journal</button>
        <button className={page === 'about' ? 'active' : ''} onClick={() => setPage('about')}>About</button>
      </nav>

      <AnimatePresence mode="wait">
        {page === 'about' ? (
          <AboutPage key="about" />
        ) : (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Category filter bar */}
            <div className="category-filter">
              <button
                className={selectedCategory === 'All' ? 'active' : ''}
                onClick={() => setSelectedCategory('All')}
              >
                All
              </button>
              {ALL_CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={selectedCategory === cat ? 'active' : ''}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.main
                key={selectedCategory}
                className="masonry-grid"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
        {filteredEntries.map((entry, index) => (
          <motion.div
            key={entry.id}
            className="masonry-item"
            onClick={() => setSelectedEntry(entry)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <AutoCarousel images={entry.imageUrls} />
            <div className="masonry-item-overlay">
              <span>View Journal Entry</span>
            </div>
          </motion.div>
        ))}
              </motion.main>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedEntry && (
          <motion.div 
            className="modal-backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelectedEntry(null)}
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()} 
            >
              <button className="modal-close" onClick={() => setSelectedEntry(null)}>✕</button>

              <div className="modal-inner">
                {/* Left: image carousel */}
                <div className="modal-carousel-side">
                  <div className="carousel-container" ref={carouselRef}>
                    {selectedEntry.imageUrls.map((img, i) => (
                      <img key={i} className="carousel-image" src={img} alt={`Slide ${i}`} />
                    ))}
                  </div>
                  {selectedEntry.imageUrls.length > 1 && (
                    <div className="carousel-nav">
                      <button className="carousel-nav-btn" onClick={() => scrollCarousel('left')}>‹</button>
                      <button className="carousel-nav-btn" onClick={() => scrollCarousel('right')}>›</button>
                    </div>
                  )}
                </div>

                {/* Right: text */}
                <div className="modal-text">
                  <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem' }}>{selectedEntry.title}</h2>
                  <p style={{ color: 'var(--modal-subtext)', fontSize: '0.85rem', margin: '0 0 1.25rem 0' }}>
                    <strong>{selectedEntry.date}</strong> — {selectedEntry.location}
                  </p>
                  <p style={{ lineHeight: '1.7', fontSize: '0.95rem' }}>{selectedEntry.description}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;