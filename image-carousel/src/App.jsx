
import { useState, useEffect } from 'react'
import './App.css'

function App() {

  const images = [
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000',
    'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1000'
  ]

  const [current, setCurrent] = useState(0)

  // Next Image
  const nextImage = () => {
    setCurrent((prev) => (prev + 1) % images.length)
  }

  // Previous Image
  const prevImage = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length)
  }

  // Automatic Image Sliding
  useEffect(() => {
    const timer = setInterval(() => {
      nextImage()
    }, 3000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="container">

      <h1>Image Carousel</h1>
      <p>Explore Beautiful Nature</p>

      <div className="carousel">

        <button className="arrow" onClick={prevImage}>
          ❮
        </button>

        <img
          src={images[current]}
          alt="Nature"
          className="carousel-image"
        />

        <button className="arrow" onClick={nextImage}>
          ❯
        </button>

      </div>

      <div className="dots">
        {images.map((image, index) => (
          <span
            key={index}
            className={current === index ? 'active' : ''}
            onClick={() => setCurrent(index)}
          >
            ●
          </span>
        ))}
      </div>

      <p className="counter">
        Image {current + 1} of {images.length}
      </p>

    </div>
  )
}

export default App
