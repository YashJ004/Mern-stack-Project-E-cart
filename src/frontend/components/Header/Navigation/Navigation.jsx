import React, { useState, useEffect } from "react";
import { BsFillMenuButtonWideFill } from "react-icons/bs";
import { FaAngleDown } from "react-icons/fa6";
import { Link } from "react-router-dom";
import toast from 'react-hot-toast';
import CategoryPanel from "../Navigation/Categorypanel";

const Navigation = () => {
  // State to control the main category panel drawer
  const [open, setOpen] = useState(false);
  // State to control the visibility of the Fashion submenu
  const [fashionSubmenuOpen, setFashionSubmenuOpen] = useState(false);
  // State to control the visibility of the Electronics submenu
  const [electronicsSubmenuOpen, setElectronicsSubmenuOpen] = useState(false);
  // State to control the visibility of the Bags submenu
  const [bagsSubmenuOpen, setBagsSubmenuOpen] = useState(false);
  // State to control the visibility of the Footwear submenu
  const [footwearSubmenuOpen, setFootwearSubmenuOpen] = useState(false);
  // State to control the visibility of the Jewelry submenu
  const [jewelrySubmenuOpen, setJewelrySubmenuOpen] = useState(false);
  // State to control the visibility of the Men submenu
  const [menSubmenuOpen, setMenSubmenuOpen] = useState(false);

  // Function to toggle the main category panel drawer
  const toggleDrawer = (state) => {
    setOpen(state);
  };

  // Function to toggle the Fashion submenu on click
  const toggleFashionSubmenu = () => {
    setFashionSubmenuOpen(!fashionSubmenuOpen);
  };

  // Function to toggle the Electronics submenu on click
  const toggleElectronicsSubmenu = () => {
    setElectronicsSubmenuOpen(!electronicsSubmenuOpen);
  };

  // Function to toggle the Bags submenu on click
  const toggleBagsSubmenu = () => {
    setBagsSubmenuOpen(!bagsSubmenuOpen);
  };

  // Function to toggle the Footwear submenu on click
  const toggleFootwearSubmenu = () => {
    setFootwearSubmenuOpen(!footwearSubmenuOpen);
  };

  // Function to toggle the Jewelry submenu on click
  const toggleJewelrySubmenu = () => {
    setJewelrySubmenuOpen(!jewelrySubmenuOpen);
  };

  // Function to toggle the Men submenu on click
  const toggleMenSubmenu = () => {
    setMenSubmenuOpen(!menSubmenuOpen);
  };
  // useEffect to close all submenus when the main drawer is closed
  useEffect(() => {
    if (!open) {
      setFashionSubmenuOpen(false);
      setElectronicsSubmenuOpen(false);
      setBagsSubmenuOpen(false);
      setFootwearSubmenuOpen(false);
      setJewelrySubmenuOpen(false);
      setMenSubmenuOpen(false);
    }
  }, [open]);

  return (
    <>
      {open && (
        <CategoryPanel key={open} open={open} toggleDrawer={toggleDrawer} />
      )}
<nav className="bg-white overflow-visible py-4 px-4">
        <div className="container flex items-center justify-start gap-6 mx-auto" style={{ maxWidth: '1400px' }}>
          <div className="col1 w-[20%] flex items-center justify-start py-3">
            <p
              className="text-black gap-2 flex items-center justify-between w-full bg-gray-100 cursor-pointer whitespace-nowrap px-3 py-2"
              onClick={() => toggleDrawer(true)}
            >
              <BsFillMenuButtonWideFill className="text-[16px]" />
              <span>Shop By Categories</span>{" "}
              <FaAngleDown className="text-[16px]" />
            </p>
          </div>
          <div className="col2 w-[55%] justify-center flex h-12">
            <ul className="flex items-center gap-6">
              <li className="list-none">
                <Link
                  to="/"
                  className="text-[14px] bg-gray-200 px-3 py-1 rounded hover:text-red-500 "
                  onClick={() => toast.success('Navigating to Home')}
                >
                  Home
                </Link>
              </li>
              <li className="list-none">
                <Link
                  to="/productlisting"
                  className="text-[14px] bg-gray-200 px-3 py-1 rounded hover:text-red-500 "
                  onClick={() => toast.success('Navigating to Product Listing')}
                >
                  
                  Productlisting
                </Link>
              </li>
              <li className="list-none">
                <Link
                  to="/about"
                  className="text-[14px] bg-gray-200 px-3 py-1 rounded hover:text-red-500 "
                  onClick={() => toast.success('Navigating to About Us')}
                >
                  About Us
                </Link>
              </li>
              <li className="list-none relative">
                <button
                  onClick={toggleFashionSubmenu}
                  className="text-[14px] bg-gray-200 px-3 py-1 rounded hover:text-red-500 "
                >
                  Fashion
                </button>

                {/* Dropdown content can be added here in the future */}

                {/* Submenu for Fashion category, shown/hidden based on fashionSubmenuOpen state */}
                <div className={`submenu absolute top-full left-0 min-w-[200px] bg-white shadow-lg mt-1 p-2 border border-gray-200 rounded-md transition-opacity ease-in-out z-10 ${fashionSubmenuOpen ? 'opacity-100' : 'opacity-0'} ${fashionSubmenuOpen ? 'visible' : 'invisible'}`}>
                  <ul className="flex flex-col gap-1 w-full">
                    <li className="list-none relative">
                      <button
                        onClick={toggleMenSubmenu}
                        className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left"
                      >
                        Men
                      </button>
                      <div className={`submenu absolute top-0 left-full min-w-[200px] bg-white shadow-lg mt-1 p-2 border border-gray-200 rounded-md transition-opacity ease-in-out ${menSubmenuOpen ? 'opacity-100' : 'opacity-0'} ${menSubmenuOpen ? 'visible' : 'invisible'}`}>
                        <ul className="flex flex-col gap-1 w-full">
                          <li className="list-none">
                            <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Shirts</button>
                          </li>
                          <li className="list-none">
                            <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Pants</button>
                          </li>
                          <li className="list-none">
                            <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Jackets</button>
                          </li>
                          <li className="list-none">
                            <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Shoes</button>
                          </li>
                        </ul>
                      </div>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Boys</button>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Girls</button>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Women</button>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Kids</button>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="list-none relative">
                <button
                onClick={toggleElectronicsSubmenu}
                 className="text-[14px] bg-gray-200 px-3 py-1 rounded hover:text-red-500 ">
                  Electronics
                </button>
                 <div className={`submenu absolute top-full left-0 min-w-[200px] bg-white shadow-lg mt-1 p-2 border border-gray-200 rounded-md transition-opacity ease-in-out z-10 ${electronicsSubmenuOpen ? 'opacity-100' : 'opacity-0'} ${electronicsSubmenuOpen ? 'visible' : 'invisible'}`}>
                  <ul className="flex flex-col gap-1 w-full">
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Laptops</button>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Mobiles</button>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Headphones</button>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Cameras</button>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Accessories</button>
                    </li>
                  </ul>
                </div>

              </li>
                
                 
                  


                
                  
                
              
              <li className="list-none relative">
                <button
                  onClick={toggleBagsSubmenu}
                  className="text-[14px] bg-gray-200 px-3 py-1 rounded hover:text-red-500 "
                >
                  Bags
                </button>
                <div className={`submenu absolute top-full left-0 min-w-[200px] bg-white shadow-lg mt-1 p-2 border border-gray-200 rounded-md transition-opacity ease-in-out z-10 ${bagsSubmenuOpen ? 'opacity-100' : 'opacity-0'} ${bagsSubmenuOpen ? 'visible' : 'invisible'}`}>
                  <ul className="flex flex-col gap-1 w-full">
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Backpacks</button>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Handbags</button>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Luggage</button>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Wallets</button>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="list-none relative">
                <button
                  onClick={toggleFootwearSubmenu}
                  className="text-[14px] bg-gray-200 px-3 py-1 rounded hover:text-red-500 "
                >
                  Footwear
                </button>
                <div className={`submenu absolute top-full left-0 min-w-[200px] bg-white shadow-lg mt-1 p-2 border border-gray-200 rounded-md transition-opacity ease-in-out z-10 ${footwearSubmenuOpen ? 'opacity-100' : 'opacity-0'} ${footwearSubmenuOpen ? 'visible' : 'invisible'}`}>
                  <ul className="flex flex-col gap-1 w-full">
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Sneakers</button>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Boots</button>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Sandals</button>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Heels</button>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="list-none relative">
                <button
                  onClick={toggleJewelrySubmenu}
                  className="text-[14px] bg-gray-200 px-3 py-1 rounded hover:text-red-500 "
                >
                  Jewelry
                </button>
                <div className={`submenu absolute top-full left-0 min-w-[200px] bg-white shadow-lg mt-1 p-2 border border-gray-200 rounded-md transition-opacity ease-in-out z-10 ${jewelrySubmenuOpen ? 'opacity-100' : 'opacity-0'} ${jewelrySubmenuOpen ? 'visible' : 'invisible'}`}>
                  <ul className="flex flex-col gap-1 w-full">
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Necklaces</button>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Earrings</button>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Rings</button>
                    </li>
                    <li className="list-none">
                      <button className="w-full text-[14px] bg-transparent px-4 py-2 rounded hover:bg-gray-100 hover:text-red-500 text-left">Bracelets</button>
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
          <div className="col3 w-[25%] flex items-center justify-center h-12">
            <p className="text-sm font-light">
              Free Delivery on Orders Over 50Rs
            </p>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navigation;
