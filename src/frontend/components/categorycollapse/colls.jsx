import React from 'react'

const collapse = () => {
  return (
    <div>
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
    </div>
  )
}

export default collapse