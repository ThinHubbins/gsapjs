import React, { useRef, useEffect } from "react";
import "./App.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BoxAnim = () => {
  const boxRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: boxRef.current,
          markers: true,
          start: 'top 80%',
          end: 'top 30%',
          toggleClass: 'black',
          scrub: 2,
        }
      })
      
      tl.to(boxRef.current, {
        x: "20vw",
        duration: 2,
      }).to(boxRef.current, {
        y: "20vw",
        duration: 1,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="section2">
      <div className="container">
        <div className="row m-0 vh-100 d-flex justify-content-center align-items-center position-relative">
          <div className="col-6 d-flex justify-content-start">
            <div className="greenBox border rounded" ref={boxRef}></div>
          </div>
          <div className="col-6 d-flex justify-content-center">
            <div className="greenBox2 border rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoxAnim;
