import React, { useEffect, useState, useRef } from "react";

const Counter = ({ value, suffix = "+" }) => {
  const [count, setCount] = useState(0);
  const [start, setStart] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
        }
      },
      {
        threshold: 0.5,
      }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, []);


  useEffect(() => {
    if (!start) return;

    let current = 0;
    const end = Number(value);

    const duration = 1500;
    const increment = end / (duration / 20);


    const timer = setInterval(() => {

      current += increment;

      if (current >= end) {
        current = end;
        clearInterval(timer);
      }

      setCount(Math.floor(current));

    }, 20);


    return () => clearInterval(timer);

  }, [start, value]);


  return (
    <span ref={counterRef}>
      {count}
      {suffix}
    </span>
  );
};


export default Counter;