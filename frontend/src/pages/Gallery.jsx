import React, {
  forwardRef,
  useEffect,
  useRef,
  useState,
} from "react";

import HTMLFlipBook from "react-pageflip";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  X,
} from "lucide-react";

import "./gallery-book.css";

/*
  Replace these sample image URLs with your own restaurant photos.
  Put video files in public/videos/ and update the video URLs.
*/

const galleryPages = [
  {
    number: "03",
    title: "Our Gallery",
    subtitle: "A glimpse of food, ambience and memorable moments at Shivajimaya.",
    layout: "first",
    photos: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000",
        alt: "Restaurant dining area",
        className: "gallery-photo-interior",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=700",
        alt: "Traditional Indian food",
        className: "gallery-photo-food-small",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=700",
        alt: "Restaurant entrance",
        className: "gallery-photo-entrance",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800",
        alt: "Indian thali",
        className: "gallery-photo-thali",
      },
      {
        type: "video",
        src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        poster: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
        alt: "A video from our kitchen",
        className: "gallery-photo-video",
      },
    ],
  },
  {
    number: "04",
    title: "Food · Ambience · Experience",
    subtitle: "A little glimpse of what makes every visit special.",
    layout: "second",
    photos: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=900",
        alt: "Traditional Indian decor",
        className: "gallery-photo-statue",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=700",
        alt: "Indian dessert",
        className: "gallery-photo-dessert",
      },
      {
        type: "video",
        src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        poster: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
        alt: "Food preparation video",
        className: "gallery-photo-video-right",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",
        alt: "Restaurant seating",
        className: "gallery-photo-seating",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800",
        alt: "Indian curry",
        className: "gallery-photo-curry",
      },
    ],
  },
  {
    number: "05",
    title: "From Our Kitchen",
    subtitle: "Fresh ingredients, traditional recipes and the joy of cooking.",
    layout: "first",
    photos: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1000",
        alt: "Freshly prepared food",
        className: "gallery-photo-interior",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700",
        alt: "Indian curry",
        className: "gallery-photo-food-small",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
        alt: "Fresh ingredients",
        className: "gallery-photo-entrance",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800",
        alt: "Traditional thali",
        className: "gallery-photo-thali",
      },
      {
        type: "video",
        src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        poster: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
        alt: "Kitchen moments",
        className: "gallery-photo-video",
      },
    ],
  },
  {
    number: "06",
    title: "Moments Together",
    subtitle: "Good food tastes even better when shared.",
    layout: "second",
    photos: [
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",
        alt: "Dining experience",
        className: "gallery-photo-statue",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=700",
        alt: "Food close-up",
        className: "gallery-photo-dessert",
      },
      {
        type: "video",
        src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        poster: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
        alt: "Restaurant experience",
        className: "gallery-photo-video-right",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=900",
        alt: "Restaurant ambience",
        className: "gallery-photo-seating",
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800",
        alt: "Special dish",
        className: "gallery-photo-curry",
      },
    ],
  },
];

// A physical page for react-pageflip
const GalleryPage = forwardRef(({ children, number }, ref) => (
  <div className="gallery-book-page" ref={ref}>
    <div className="gallery-page-inner">
      <div className="gallery-page-top-border" />

      <div className="gallery-page-content">{children}</div>

      <div className="gallery-page-footer">
        <span />
        <b>{number}</b>
        <span />
      </div>

      <div className="gallery-page-bottom-border" />
    </div>
  </div>
));

GalleryPage.displayName = "GalleryPage";

// Photo or video thumbnail
function GalleryMedia({ photo, onOpen }) {
  return (
    <button
      type="button"
      className={`gallery-media ${photo.className}`}
      onClick={() => onOpen(photo)}
      aria-label={
        photo.type === "video"
          ? `Play ${photo.alt}`
          : `View ${photo.alt}`
      }
    >
      <img
        src={photo.poster || photo.src}
        alt={photo.alt}
        loading="lazy"
      />

      {photo.type === "video" && (
        <span className="gallery-play-button">
          <Play size={22} fill="currentColor" />
        </span>
      )}
    </button>
  );
}

// Gallery page content
function GallerySpreadPage({ page, onOpen }) {
  return (
    <div className={`gallery-spread gallery-spread-${page.layout}`}>
      {page.layout === "first" ? (
        <>
          <div className="gallery-heading">
            <span>✦</span>
            <h2>{page.title}</h2>
            <span>✦</span>
          </div>

          <p className="gallery-subtitle">{page.subtitle}</p>
        </>
      ) : (
        <div className="gallery-section-heading">
          <span />
          <h2>{page.title}</h2>
          <span />
        </div>
      )}

      <div className="gallery-photo-grid">
        {page.photos.map((photo, index) => (
          <GalleryMedia
            key={`${page.number}-${index}`}
            photo={photo}
            onOpen={onOpen}
          />
        ))}
      </div>
    </div>
  );
}

export default function Gallery() {
  const bookRef = useRef(null);

  const [currentPage, setCurrentPage] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState(null);

  useEffect(() => {
    const updateLayout = () => {
      setMobile(window.innerWidth < 768);
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);

    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const nextPage = () => {
    bookRef.current?.pageFlip()?.flipNext();
  };

  const previousPage = () => {
    bookRef.current?.pageFlip()?.flipPrev();
  };

  // Two introductory/closing pages plus four gallery pages
  const totalPages = galleryPages.length + 2;

  return (
    <section className="gallery-book-section">
      <div className="gallery-book-intro">
        <span>OUR MEMORIES</span>
        <h1>Gallery</h1>
        <p>Food, ambience and moments worth remembering.</p>
      </div>

      <div className="gallery-book-stage">
        <div className="gallery-book-cover">
          <div className="gallery-book-cover-inner">
            <HTMLFlipBook
              key={mobile ? "gallery-mobile" : "gallery-desktop"}
              ref={bookRef}
              width={mobile ? 340 : 470}
              height={mobile ? 570 : 620}
              size="fixed"
              minWidth={mobile ? 340 : 470}
              maxWidth={mobile ? 340 : 470}
              minHeight={mobile ? 570 : 620}
              maxHeight={mobile ? 570 : 620}
              showCover={false}
              usePortrait={mobile}
              startPage={0}
              drawShadow
              flippingTime={900}
              maxShadowOpacity={0.45}
              mobileScrollSupport
              onFlip={(event) => setCurrentPage(event.data)}
              className="gallery-flip-book"
            >
              {/* Opening page */}
              <GalleryPage number="02">
                <div className="gallery-opening-page">
                  <span className="gallery-opening-flourish">❧</span>
                  <h2>Shivajimaya</h2>
                  <p>Stories in every frame</p>
                  <span className="gallery-opening-since">
                    SINCE 2012
                  </span>
                </div>
              </GalleryPage>

              {/* Gallery pages */}
              {galleryPages.map((page) => (
                <GalleryPage key={page.number} number={page.number}>
                  <GallerySpreadPage
                    page={page}
                    onOpen={setSelectedMedia}
                  />
                </GalleryPage>
              ))}

              {/* Closing page */}
              <GalleryPage number="07">
                <div className="gallery-opening-page gallery-closing-page">
                  <span className="gallery-opening-flourish">✦</span>
                  <h2>Thank You</h2>
                  <p>We look forward to making more memories with you.</p>
                  <span className="gallery-opening-since">
                    SHIVAJIMAYA
                  </span>
                </div>
              </GalleryPage>
            </HTMLFlipBook>
          </div>
        </div>
      </div>

      {/* Page navigation */}
      <div className="gallery-book-controls">
        <button
          type="button"
          onClick={previousPage}
          disabled={currentPage === 0}
          className="gallery-nav-button"
        >
          <ChevronLeft size={17} />
          Previous
        </button>

        <div className="gallery-page-indicators">
          {Array.from(
            { length: Math.ceil(totalPages / 2) },
            (_, index) => {
              const active = Math.floor(currentPage / 2) === index;

              return (
                <button
                  type="button"
                  key={index}
                  className={active ? "active" : ""}
                  onClick={() => {
                    bookRef.current?.pageFlip()?.flip(index * 2);
                  }}
                  aria-label={`Go to spread ${index + 1}`}
                />
              );
            }
          )}
        </div>

        <button
          type="button"
          onClick={nextPage}
          disabled={currentPage >= totalPages - 1}
          className="gallery-nav-button"
        >
          Next
          <ChevronRight size={17} />
        </button>
      </div>

      {/* Image / video viewer */}
      {selectedMedia && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedMedia(null)}
          role="presentation"
        >
          <button
            type="button"
            className="gallery-lightbox-close"
            onClick={() => setSelectedMedia(null)}
            aria-label="Close viewer"
          >
            <X size={24} />
          </button>

          <div
            className="gallery-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            {selectedMedia.type === "video" ? (
              <video
                src={selectedMedia.src}
                controls
                autoPlay
                playsInline
              />
            ) : (
              <img src={selectedMedia.src} alt={selectedMedia.alt} />
            )}

            <p>{selectedMedia.alt}</p>
          </div>
        </div>
      )}
    </section>
  );
}