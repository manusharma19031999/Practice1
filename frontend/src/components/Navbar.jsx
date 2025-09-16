import React from 'react'
import {Link} from "react-router-dom"

const Navbar = () => {
  return (
    <>
    <Link to="/">Home</Link>
    <Link to="/add">CreateProfile</Link>
    <Link to="/allProfiles">All Profiles</Link>
    <Link to="/updateProfile">Update Profile</Link>
    </>
  )
}

export default Navbar