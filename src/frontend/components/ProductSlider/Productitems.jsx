import React from 'react'
import E1 from '../../src/assets/E1.jpg'
import E2 from '../../src/assets/E2.jpg'
import E3 from '../../src/assets/E3.jpg'
import E4 from '../../src/assets/E4.jpg'

export const Productitems = () => {
  return (
    <div className="Productitems flex gap-4">
        <div className="card border rounded-lg shadow-md p-4 bg-white">
            <img src={E1} alt="E1" className="w-32 h-32 object-cover mx-auto" />
            <p className="text-center text-red-500 font-bold">20% Off</p>
            <h3>
                <p className="text-center mt-2 text-sm">Product 1</p>
            </h3>
        </div>
        <div className="card border rounded-lg shadow-md p-4 bg-white">
            <img src={E2} alt="E2" className="w-32 h-32 object-cover mx-auto" />
            <p className="text-center text-red-500 font-bold">20% Off</p>
            <h3>
                <p className="text-center mt-2 text-sm">Product 2</p>
            </h3>
        </div>
        <div className="card border rounded-lg shadow-md p-4 bg-white">
            <img src={E3} alt="E3" className="w-32 h-32 object-cover mx-auto" />
            <p className="text-center text-red-500 font-bold">20% Off</p>
            <h3>
                <p className="text-center mt-2 text-sm">Product 3</p>
            </h3>
        </div>
        <div className="card border rounded-lg shadow-md p-4 bg-white">
            <img src={E4} alt="E4" className="w-32 h-32 object-cover mx-auto" />
            <p className="text-center text-red-500 font-bold">20% Off</p>
            <h3>
                <p className="text-center mt-2 text-sm">Product 4</p>
            </h3>
        </div>
        </div>
  )
}
export default Productitems;