import React from "react";
import { Link, NavLink } from "react-router";
import "./navbar.css";
import logo from "../../assets/greennest-logo.png";
// import { AuthContext } from "../../context/AuthProvider";

const Navbar = () => {
//   const { user, handleSignOut ,loading, setLoading } = use(AuthContext);

//   const handleLogOut = ()=>{
//     handleSignOut()
//         .then(()=> {
//           console.log('Successfully Signed Out')
//           setLoading(false)
//         })
//         .catch(err => console.log(err))
//   }

  const navItems = (
    <>
      <li key="1" className="font-semibold">
        <NavLink to="/">Home</NavLink>
      </li>
      <li key="2" className="font-semibold">
        <NavLink to="/about">About</NavLink>
      </li>
      <li key="3" className="font-semibold">
        <NavLink to="/career">Career</NavLink>
      </li>
    </>
  );
  const signAll = (
    <>
      <a href="/auth/login" key="1" className="btn btn-sm md:btn-md btn-secondary hover:bg-primary hover:text-primary-content border-0">
        Login
      </a>
      <a href="/auth/register" key="2" className="btn btn-sm md:btn-md btn-primary hover:bg-secondary hover:text-secondary-content border-0">
        Register
      </a>
    </>
  );

  return (
    <div className=" shadow-md">
    <div className="max-w-[1440px] mx-auto navbar flex items-center">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn p-1 btn-ghost md:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            id="nav"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {navItems}
          </ul>
        </div>
        <Link to={'/'}><img src={logo} alt="logo" className="w-35 md:w-50 cursor-pointer"/></Link>
      </div>
      <div className="navbar-center hidden md:flex">
        <ul id="nav" className="menu menu-horizontal px-1 flex gap-4">
          {navItems}
        </ul>
      </div>
      <div className="navbar-end flex items-center gap-4">
        {/* {user && 
        <img
          src={user.photoURL}
          alt="User"
          className="w-7 md:w-10 h-7 md:h-10 rounded-full"
        />} */}
        {/* {user ? (
          <button onClick={handleLogOut} className="btn btn-sm md:btn-md btn-warning px-6">
            Log out
          </button>
        ) : (signAll)} */}
          {signAll}
      </div>
    </div>
    </div>
  );
};

export default Navbar;
