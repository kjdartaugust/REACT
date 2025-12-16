import { NavLink } from "react-router-dom";


export default function Navbar() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center bg-pink-700">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/services">Services</NavLink>
    </div>
  )
}


//  <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center"></div>