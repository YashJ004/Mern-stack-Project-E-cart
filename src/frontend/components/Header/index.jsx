import React, { useContext } from "react";
import { Link } from "react-router-dom";
import logo from "/logo.jpg";
import Search from "../Search";
import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Badge from "@mui/material/Badge";
import { CartContext } from "@/context/CartContext"; // Import CartContext for cart functionality
import { IoCartOutline } from "react-icons/io5";
import { IoIosGitCompare } from "react-icons/io";
import { FaUser, FaSignOutAlt } from "react-icons/fa";
import Navigation from "./Navigation/Navigation";
import CategoryPanel from "./Navigation/Categorypanel";
import { useAuth } from "@/context/AuthContext";



const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: -3,
    top: 13,
    border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
    padding: "0 4px",
  },
}));

const Header = () => {
  // Use cart context to get cart item count for the badge
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('Header must be used within a CartProvider');
  }
  const { getCartItemCount } = context;

  // Use auth context for user authentication
  const { user, logout } = useAuth();

  return (
<header>
      <div className="top-strip py-3 border-t-[1px] border-b-[1px] border-gray-300 bg-gray-100 text-gray-600 text-[14px]">
        <div className="container mx-auto" style={{ maxWidth: '1400px' }}>
          <div className="flex items-center">
            <div className="call flex-1 flex items-center gap-3">
              <p className="text-[14px] bg-red-500 px-3 py-1 rounded text-white">
                Get up to 30% off on selected items. Use Code: OFF30
              </p>
            </div>
            <div className="col2 flex items-center">
              <ul className="flex items-center gap-2 m-0 p-0 list-none">
                <li>
                  <Link
                    to="/help"
                    className="text-[14px] bg-gray-200 px-3 py-1 rounded hover:text-red-500 "
                  >
                    Help & FAQs
                  </Link>
                </li>
                <li>
                  <Link
                    to="/order-tracking"
                    className="text-[14px] bg-gray-200 px-3 py-1 rounded  hover:text-red-500"
                  >
                    Order Tracking
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>







{/* Header main section */}
      <div className="header py-5 border-b-[1px] border-gray-300 bg-white">
        <div className="container mx-auto flex items-center justify-between py-4" style={{ maxWidth: '1400px' }}>
          <div className="col1 w-[25%]">
            <Link to="/">
              <img src={logo} alt="Logo" className="h-10" />
            </Link>
          </div>
          <div className="col2 w-[45%] flex justify-center">
            {/* Search Component */}
            <Search />
          </div>
          <div className="col3 w-[30%] flex items-center justify-end">
            <ul className="flex items-center gap-2 m-0 p-0 list-none">
              {user ? (
                <>
                  <li className="flex items-center gap-2">
                    <FaUser className="text-gray-600" />
                    <span className="text-[14px] font-medium text-gray-800">
                      Welcome, {user.name}
                    </span>
                  </li>
                  <li>
                    <Link to="/account">
                      <IconButton aria-label="account">
                        <FaUser />
                      </IconButton>
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={logout}
                      className="text-[14px] bg-red-500 px-3 py-1 rounded hover:bg-red-600 text-white rounded-full flex items-center gap-1"
                    >
                      <FaSignOutAlt />
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link
                      to="/login"
                      className="text-[14px] bg-blue-200 px-3 py-1 rounded hover:bg-pink-300 rounded-full inline-block"
                    >
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/register"
                      className="text-[14px] bg-red-400 px-3 py-1 rounded hover:bg-red-300 rounded-full inline-block"
                    >
                      Register
                    </Link>
                  </li>
                  <li>
                    <Link to="/admin/login">
                      <button
                        type="button"
                        className="text-[14px] bg-green-500 px-3 py-1 rounded hover:bg-green-600 text-white rounded-full"
                      >
                        Admin Login
                      </button>
                    </Link>
                  </li>
                </>
              )}
              <li className="ml-4">
                <div className="flex items-center gap-3">
                  <Link to="/cart">
                    <IconButton aria-label="cart">
                      <StyledBadge badgeContent={getCartItemCount()} color="secondary">
                        <ShoppingCartIcon />
                      </StyledBadge>
                    </IconButton>
                  </Link>
                  <IconButton aria-label="compare">
                    <IoIosGitCompare />
                  </IconButton>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>


      {/* Navigation Component */}

    <Navigation  />

     
    </header>
  );
};

export default Header;
