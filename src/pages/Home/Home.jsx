import React from 'react';
import './Home.css';
import Navbar from '../../components/Navbar/Navbar';
import hero_banner from '../../assets/hero-banner2.avif'
import hero_title from '../../assets/hero-tille.png'
import play_icon from '../../assets/play-button.png'
import info_icon from '../../assets/info.png'
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <div className="hero">
        <img src={hero_banner} alt="hero-banner" className="banner-img" />
        <div className="hero-caption">
          <img src={hero_title} alt="hero-title" className="caption-img" />
          <p>
            When greed paves the way for betrayal, scheming and murder, a young
            tribal reluctantly dons the traditions of his ancestors to seek
            justice.
          </p>
          <div className="hero-btns">
            <button className="btn">
              <img src={play_icon} alt="paly_btn" />
              Play
            </button>
            <button className="btn dark-btn">
              <img src={info_icon} alt="info_btn" />
              Info
            </button>
          </div>
          <TitleCards />
        </div>
      </div>
      <div className="more-cards">
        <TitleCards title={"Blockbuster Movies"} category={"popular"} />
        <TitleCards title={"Only on Netflix"} category={"now_playing"} />
        <TitleCards title={"Upcoming"} category={"upcoming"} />
        <TitleCards title={"Top Pics for You"} category={"top_rated"} />
      </div>
      <Footer />
    </div>
  );
}

export default Home