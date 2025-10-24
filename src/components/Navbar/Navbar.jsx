import React, { useEffect, useRef } from 'react';
import './Navbar.css'
import logo from "../../assets/Netflix_Logo_RGB.svg";
import search from '../../assets/loupe.svg'
import bell from '../../assets/bell (1).svg'
import profile from '../../assets/profile.svg'
import dropdown from '../../assets/caret-down.svg'
import { logout } from '../../firebase';

const Navbar = () => {

  const navRef = useRef()
  
  useEffect(() => {
    window.addEventListener('scroll', () => {
      if (window.scrollY >= 80) {
        navRef.current.classList.add('nav-dark')
      } else {
        navRef.current.classList.remove('nav-dark')
      }
    })
  },[])

  return (
    <div ref={navRef} className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="Netflix-logo" />
        <ul>
          <li>Home</li>
          <li>Tv & Shows</li>
          <li>Movies</li>
          <li>New & Popilar</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={search} alt="Search-icon" className="icons" />
        <p>Childran</p>
        <img src={bell} alt="bell-icon" className="icons" />
        <div className="navbar-profile">
          <img src={profile} alt="profile-logo" className='profile' />
          <img src={dropdown} alt="dropdown-icon" className='icons' />
          <div className="dropdown">
            <p onClick={()=>{logout()}}>Sign Out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar