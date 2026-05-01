import React, { useState, useEffect } from "react";
import { Box, Drawer, List, ListItemButton, Button } from "@mui/material";
import { IoClose } from "react-icons/io5";
import { CiSquarePlus } from "react-icons/ci";

const CategoryPanel = ({ open, toggleDrawer }) => {
  const [isSubMenuOpen, setSubMenuOpen] = useState(false);
  const [isBagsSubMenuOpen, setBagsSubMenuOpen] = useState(false);

  const toggleSubMenu = () => {
    setSubMenuOpen((prev) => !prev);
  };

  const toggleBagsSubMenu = () => {
    setBagsSubMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!open) {
      setSubMenuOpen(false);
      setBagsSubMenuOpen(false);
    }
  }, [open]);

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation">
      <h3 className="p-3 text-[20px] bg-gray-200 flex items-center">
        Show By Categories <IoClose />
      </h3>
      <div className="scroll">
        <ul className="w-full">
          <li className="list-none flex flex-col border-b-[1px] border-gray-300 p-3 hover:bg-gray-100">
            <div className="flex items-center justify-between cursor-pointer">
              <Button
                onClick={toggleSubMenu}
                className="bg-gray-200 px-3 py-1 rounded hover:text-red-500"
              >
                Fashion
              </Button>
              <CiSquarePlus
                onClick={toggleSubMenu}
                className="cursor-pointer"
              />
            </div>

            {isSubMenuOpen && (
              <div className="submenu w-full pl-3 mt-2">
                <List>
                  <ListItemButton
                    key="apparel"
                    className="p-2 hover:bg-gray-100 cursor-pointer relative"
                  >
                    <Button className="bg-gray-200 px-3 py-1 rounded hover:text-red-500">
                      Apparel
                    </Button>
                    <CiSquarePlus className="cursor-pointer" />
                  </ListItemButton>
                  <ListItemButton
                    key="accessories"
                    className="p-2 hover:bg-gray-100 cursor-pointer relative"
                  >
                    <Button className="bg-gray-200 px-3 py-1 rounded hover:text-red-500">
                      Accessories
                    </Button>
                    <CiSquarePlus className="cursor-pointer" />
                  </ListItemButton>
                </List>
              </div>
            )}
          </li>
        </ul>
      </div>
    </Box>
  );

  return (
    <Drawer anchor="left" open={open} onClose={() => toggleDrawer(false)}>
      <Box sx={{ width: 250 }} role="presentation">
        <h3 className="p-3 text-[20px] bg-gray-200 flex items-center justify-between">
          Show By Categories
          <IoClose
            onClick={() => toggleDrawer(false)}
            className="cursor-pointer ml-auto"
          />
        </h3>
        <div className="scroll">
          <ul className="w-full">
            <li className="list-none flex flex-col border-b-[1px] border-gray-300 p-3 hover:bg-gray-100">
              <div className="flex items-center justify-between cursor-pointer">
                <Button
                  onClick={toggleSubMenu}
                  className="bg-gray-200 px-3 py-1 rounded hover:text-red-500"
                >
                  Fashion
                </Button>
                <CiSquarePlus
                  onClick={toggleSubMenu}
                  className="cursor-pointer"
                />
              </div>

              

              {isSubMenuOpen && (
                <div className="submenu w-full pl-3 mt-2">
                  <List>
                    <ListItemButton
                      key="apparel"
                      className="p-2 hover:bg-gray-100 cursor-pointer relative"
                    >
                      <Button className="bg-gray-200 px-3 py-1 rounded hover:text-red-500">
                        Apparel
                      </Button>
                      <CiSquarePlus className="cursor-pointer" />
                    </ListItemButton>
                    <ListItemButton
                      key="accessories"
                      className="p-2 hover:bg-gray-100 cursor-pointer relative"
                    >
                      <Button className="bg-gray-200 px-3 py-1 rounded hover:text-red-500">
                        Accessories
                      </Button>
                      <CiSquarePlus className="cursor-pointer" />
                    </ListItemButton>
                  </List>
                </div>
              )}
              <div className="flex items-center justify-between cursor-pointer">
                <Button className="bg-gray-200 px-3 py-1 rounded hover:text-red-500">
                  Bags
                </Button>
                <CiSquarePlus className="cursor-pointer" />
              </div>
            </li>
          </ul>
        </div>
      </Box>
    </Drawer>
  );
};

export default CategoryPanel;
