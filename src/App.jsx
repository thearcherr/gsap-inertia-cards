import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import InertiaPlugin from 'gsap/InertiaPlugin'

gsap.registerPlugin(InertiaPlugin);

function App() {

  const getDegree = (i) => {
    switch (i) {
      case 0:
        return "-15"

        case 1:
          return "10"

          case 2:
            return "35"
    
      default:
        break;
    }
  }

  const ref = useRef(null);

  useGSAP(() => {
    const img = document.querySelectorAll(".card");

    img.forEach((img) => {
      let lastX = 0,
      lastY = 0,
      speedX = 0,
      speedY = 0;

      const startRotation = gsap.getProperty(img, "rotation");
      const startX = gsap.getProperty(img, "x");
      const startY = gsap.getProperty(img, "y");

      const onMove = (e) => {
        speedX = e.clientX - lastX;
        speedY = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
      }

      const onEnter = (e) => {
        speedX = 0;
        speedY = 0;
        lastX = e.clientX;
        lastY = e.clientY;
      }

      const onLeave = (e) => {
        gsap.to(img, {
        duration: 1.4,
        ease: "power3.out",
        inertia: {
        resistance: 40,
        x: { velocity: speedX * 18, end: startX },
        y: { velocity: speedY * 18, end: startY },
        rotation: {
        velocity: speedX * 1.5,
        end: startRotation,
        min: startRotation - 15,
        max: startRotation + 15,
    },
  },
});

      }

      img.addEventListener("mousemove", onMove);
      img.addEventListener("mouseenter", onEnter);
      img.addEventListener("mouseleave", onLeave);
    })
    
  })

  return (
    <div className="h-screen w-screen relative flex items-center justify-center overflow-hidden">
      {Array.from({length: 3}).map((_, i) => (
        <img key={i} className='card' src={`/images/card${i+1}.jpg`} 
        height={i === 0 ? 180 : 250} 
        width={i === 0 ? 180 : 200} 
        style={{
          transform: `rotate(${getDegree(i)}deg)`
        }}
        />
      ))}
    </div>
  )
}

export default App
