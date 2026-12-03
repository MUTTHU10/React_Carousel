# Ex05 Image Carousel
## Date: 03.12.2026

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
App.css
~~~

.container {
  text-align: center;
  margin-top: 50px;
}

h1 {
  font-size: 35px;
  color: #222;
  margin-bottom: 10px;
}

.container p {
  color: #666;
  margin-bottom: 25px;
}

.carousel {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.carousel-image {
  width: 600px;
  height: 350px;
  object-fit: cover;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.arrow {
  background-color: #222;
  color: white;
  border: none;
  padding: 12px 18px;
  font-size: 22px;
  border-radius: 8px;
  cursor: pointer;
}

.arrow:hover {
  background-color: #555;
}

.dots {
  margin-top: 25px;
}

.dots span {
  font-size: 22px;
  margin: 8px;
  color: #bbb;
  cursor: pointer;
}

.dots .active {
  color: #222;
}

.counter {
  margin-top: 15px;
  font-size: 14px;
}
~~~

index.css
~~~

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background-color: #f4f4f4;
}
~~~

App.jsx
~~~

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

~~~
## OUTPUT

<img width="1917" height="971" alt="Screenshot 2026-12-03 191558" src="https://github.com/user-attachments/assets/01a68973-46d1-4650-8ea9-424a0427f2b5" />

<img width="1917" height="970" alt="Screenshot 2026-12-03 191617" src="https://github.com/user-attachments/assets/33da0b0a-2057-4065-b053-1a55d1f2c52a" />

<img width="1913" height="973" alt="Screenshot 2026-12-03 191520" src="https://github.com/user-attachments/assets/dba58dee-6261-4fc5-bafc-06a310e6f58d" />

## RESULT
The program for creating Image Carousel using React is executed successfully.
