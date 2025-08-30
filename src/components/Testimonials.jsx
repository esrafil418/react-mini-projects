import React from "react";
import { useState } from "react";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonials = [
    {
      quote: "It always seems impossible until it’s done.",
      author: "Nelson Mandela",
    },
    {
      quote:
        "Happiness is not something ready-made. It comes from your own actions.",
      author: "Dalai Lama",
    },
    {
      quote: "Laugh as much as you breathe and love as long as you live.",
      author: "Johnny Depp",
    },
    {
      quote: "If I’m gonna tell a real story, I’m gonna start with my name.",
      author: "Kendrick Lamar",
    },
    {
      quote: "Change the world by being yourself.",
      author: "Amy Poehler",
    },
    {
      quote: "You must expect great things of yourself before you can do them.",
      author: "Michael Jordan",
    },
    {
      quote: "Everything you can imagine is real.",
      author: "Pablo Picasso",
    },
    {
      quote:
        "Normality is a paved road: it’s comfortable to walk but no flowers grow.",
      author: "Vincent van Gogh",
    },
    {
      quote: "Simplicity is the ultimate sophistication.",
      author: "Leonardo da Vinci",
    },
    {
      quote: "Love yourself first and everything else falls into line.",
      author: "Lucille Ball",
    },
    {
      quote: "Lead from the heart, not the head.",
      author: "Princess Diana",
    },
    {
      quote: "There is no substitute for hard work.",
      author: "Thomas Edison",
    },
    {
      quote: "Turn your wounds into wisdom.",
      author: "Oprah Winfrey",
    },
    {
      quote: "I have nothing to lose but something to gain.",
      author: "Eminem",
    },
    {
      quote:
        "To succeed in life, you need three things: a wishbone, a backbone, and a funny bone.",
      author: "Reba McEntire",
    },
    {
      quote:
        "Life is like riding a bicycle. To keep your balance, you must keep moving.",
      author: "Albert Einstein",
    },
    {
      quote: "It is never too late to be what you might have been.",
      author: "George Eliot",
    },
    {
      quote: "The time is always right to do what is right.",
      author: "Martin Luther King Jr.",
    },
    {
      quote:
        "Life isn’t about finding yourself. Life is about creating yourself.",
      author: "George Bernard Shaw",
    },
    {
      quote: "If you tell the truth you don’t have to remember anything",
      author: "Mark Twain",
    },
  ];
  // ! From https://medium.com/@anferneeck/70-short-and-simple-life-quotes-71cb8f8b78f3 👆👆👆

  const handlePrevClick = () => {
    setCurrentIndex(
      (currentIndex + testimonials.length - 1) % testimonials.length
    );
  };

  const handleNextClick = () => {
    setCurrentIndex((currentIndex + 1) % testimonials.length);
  };

  return (
    <div className="testimonials">
      <div className="testimonials-quote">
        {testimonials[currentIndex].quote}
      </div>
      {testimonials[currentIndex].author}
      <div className="testimonials-author"></div>

      <div className="testimonials-nav">
        <button onClick={handlePrevClick}>Prev</button>
        <button onClick={handleNextClick}>Next</button>
      </div>
    </div>
  );
};

export default Testimonials;
