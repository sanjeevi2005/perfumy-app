import React from 'react';
import ReactDOM from 'react-dom/client';
import './style.css';
import one from './images/one.jpg';
import two from './images/two.jpg';
import three from './images/three.jpg';

// Navbar Component
function Navbar() {
  return (
    <nav>
      <h1>My App</h1>
      <ul>
        <li><a href="#home">Home|</a></li>
        <li><a href="#about">About|</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav >
  )
}


// searchbar component
function Searchbar() {
  return (
    <div className='searchbar'>
      <input type="text" placeholder='Search...' />
    </div>
  )
}


// Products component
function Products() {
  return (
    <div className="products">
      <div className="box">
        <img src={one} alt="images" />
        <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p>
      </div>
      <div className="box">
        <img src={two} alt="images" />
        <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p>
      </div>
      <div className="box">
        <img src={three} alt="images" />
        <p>Designer Club-Be Spoke by Perfume Lounge Men's Perfume | Premium Long Lasting Perfume</p>
      </div>
    </div>
  )
}

// About us component
function About() {
  return (
    <div className="about">
      <h1>About Us</h1>
      <p>We are a company dedicated to providing high-quality perfumes and fragrances for men and women.
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloremque atque sed blanditiis molestiae aut vitae earum cumque libero maxime quibusdam est adipisci sequi voluptas ullam, mollitia odit, dolorum suscipit? Tempora rerum quam, rem incidunt ipsa est ad nisi modi consequatur, minima facere debitis unde tempore, laborum quidem repellendus! A consequuntur facere reiciendis minus sunt magni inventore qui nesciunt, in, dolores soluta, ducimus fugiat laudantium accusamus maiores modi doloremque aut. Ipsam ut ad ea saepe sit pariatur expedita inventore eveniet non tenetur quos, hic deserunt labore assumenda! Delectus, iusto inventore. Facilis officiis aliquid saepe sed mollitia pariatur at sapiente eligendi earum.
      </p>
    </div>
  )
}

// Footer component
function Footer() {
  return (
    <footer>
      <div className="contact">
        <h1>Contact Us</h1>
        <p>983-765-4321</p>
        <p>info@myapp.com</p>
      </div>
      <hr/>
      <p className='copyright'>
        W3Schools is optimized for learning and training. Examples might be simplified to improve reading and learning. Tutorials, references, and examples are constantly reviewed to avoid errors, but we cannot warrant full correctness of all content. While using W3Schools, you agree to have read and accepted our terms of use, cookie and privacy policy.

        Copyright 1999-2023 by Refsnes Data. All Rights Reserved.
        W3Schools is Powered by W3.CSS.
      </p>
    </footer>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <div>
    <Navbar />
    <Searchbar />
    <Products />
    <About />
    <Footer />
  </div>
);