
import { Link, useNavigate } from "react-router-dom";

import { ScanSearch, ShieldCheck } from "lucide-react";

import { useAuth } from "../context/AuthContext";

export default function Navbar() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();


  function handleLogout() {

    logout();

    navigate("/");

  }


  return (

    <nav className="navbar">

      <Link to="/" className="logo">

        <ScanSearch size={30} />

        CareerLens AI

      </Link>


      <div className="nav-links">

        <Link to="/">Home</Link>

        {user ? (

          <>

            <Link to="/dashboard">

              Dashboard

            </Link>


            {/* Administrator-only navigation */}

            {user.role === "ADMIN" && (

              <Link
                to="/admin"
                className="inline-flex items-center gap-2 font-semibold text-purple-600"
              >

                <ShieldCheck size={18} />

                Admin Panel

              </Link>

            )}


            <button
              className="primary-btn"
              onClick={handleLogout}
            >

              Logout

            </button>

          </>

        ) : (

          <>

            <Link to="/login">

              Login

            </Link>

            <Link
              to="/register"
              className="primary-btn"
            >

              Get Started

            </Link>

          </>

        )}

      </div>

    </nav>

  );

}
