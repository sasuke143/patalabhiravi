import { useState, useEffect } from "react";
import "./Banner.css";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1505678261036-a3fcc5e884ee",
    title: "The Whispering Shadows",
    caption: "Not every sound in the dark is harmless..."
  },
  {
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    title: "The Haunted Path",
    caption: "Some roads should never be taken..."
  },
  {
    image: "https://images.unsplash.com/photo-1496449903678-68ddcb189a24",
    title: "Midnight Ritual",
    caption: "What awakens after midnight?"
  }
];

export default function Banner() {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setIndex((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  // auto slide
  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="banner">

      {/* Image */}
      <img src={slides[index].image} alt="banner" />

      {/* Overlay Text */}
      <div className="overlay">
        <h2>{slides[index].title}</h2>
        <p>{slides[index].caption}</p>
      </div>

      {/* Arrows */}
      <button className="arrow left" onClick={prevSlide}>❮</button>
      <button className="arrow right" onClick={nextSlide}>❯</button>

      {/* Dots */}
      <div className="dots">
        {slides.map((_, i) => (
          <span
            key={i}
            className={i === index ? "dot active" : "dot"}
            onClick={() => setIndex(i)}
          ></span>
        ))}
      </div>

    </div>
  );
}