import React from 'react'
import aboutimage from '../images/about.png'
const About = () => {
  return (
    <div id='about'>
        <div className="about-img">
            <img src={aboutimage} alt='' />
        </div>
        <div className="about-text">
            <h1>LEARN MORE ABOUT US</h1>
            <p>We are dedicated to helping you reach your fitness goals with professional training, state-of-the-art equipment, and a supportive community.
              Whether you're a beginner or an experienced athlete, we provide the tools and motivation you need to become the best version of yourself.</p>
              <button>READ MORE</button>
        </div>
    </div>
  )
}

export default About