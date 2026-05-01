import React, { useState, useEffect } from 'react';
import HomeSlider from '../../Frontend/components/Slider/HomeSlider.jsx';
import HomeCatslider from '../../Frontend/components/Catslider/HomeCatslider.jsx';
import { FaShippingFast, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import Baners from '../../Frontend/components/Adbaners/baners.jsx';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import ProductSlider from '../../Frontend/components/ProductSlider/ProductSlider.jsx';

// Sample products data structure with categories
const productsData = {
  0: [ // Electronics
    { id: 1, name: 'Smartphone', image: '../../../src/assets/E1.jpg', offer: '20% Off' },
    { id: 2, name: 'Laptop', image: '../../../src/assets/E2.jpg', offer: '15% Off' },
    { id: 3, name: 'Headphones', image: '../../../src/assets/E3.jpg', offer: '10% Off' },
    { id: 4, name: 'Smartwatch', image: '../../../src/assets/E4.jpg', offer: '25% Off' },
    { id: 5, name: 'Tablet', image: '../../../src/assets/f1.jpg', offer: '30% Off' },
  ],
  1: [ // Jewelry
    { id: 6, name: 'Gold Necklace', image: '../../../src/assets/f2.jpg', offer: 'Buy 1 Get 1' },
    { id: 7, name: 'Diamond Ring', image: '../../../src/assets/f3.jpg', offer: '20% Off' },
    { id: 8, name: 'Silver Bracelet', image: '../../../src/assets/f4.webp', offer: '15% Off' },
    { id: 9, name: 'Pearl Earrings', image: '../../../src/assets/logo.jpg', offer: 'Free Shipping' },
    { id: 10, name: 'Watch', image: '../../../src/assets/p2.jpg', offer: '10% Off' },
  ],
  2: [ // Men's Clothing
    { id: 11, name: 'Casual Shirt', image: '../../../src/assets/p3.jpg', offer: '20% Off' },
    { id: 12, name: 'Jeans', image: '../../../src/assets/p4.jpg', offer: 'Buy 2 Get 1' },
    { id: 13, name: 'Jacket', image: '../../../src/assets/p5.jpg', offer: '15% Off' },
    { id: 14, name: 'Sneakers', image: '../../../src/assets/p6.jpg', offer: 'Free Shipping' },
    { id: 15, name: 'T-Shirt', image: '../../../src/assets/s1.png', offer: '25% Off' },
  ],
  3: [ // Women's Clothing
    { id: 16, name: 'Dress', image: '../../../src/assets/s2.png', offer: '20% Off' },
    { id: 17, name: 'Blouse', image: '../../../src/assets/s3.png', offer: '10% Off' },
    { id: 18, name: 'Skirt', image: '../../../src/assets/s4.png', offer: 'Buy 1 Get 1' },
    { id: 19, name: 'Heels', image: '../../../src/assets/s5.png', offer: '15% Off' },
    { id: 20, name: 'Handbag', image: '../../../src/assets/E1.jpg', offer: 'Free Shipping' },
  ],
  4: [ // Kid's Clothing
    { id: 21, name: 'T-Shirt', image: '../../../src/assets/E2.jpg', offer: '20% Off' },
    { id: 22, name: 'Shorts', image: '../../../src/assets/E3.jpg', offer: '10% Off' },
    { id: 23, name: 'Hoodie', image: '../../../src/assets/E4.jpg', offer: '15% Off' },
    { id: 24, name: 'Sneakers', image: '../../../src/assets/f1.jpg', offer: 'Free Shipping' },
    { id: 25, name: 'Dress', image: '../../../src/assets/f2.jpg', offer: '25% Off' },
  ],
};

const Home = () => {
  const [value, setValue] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const savedUserName = localStorage.getItem('userName');
    if (savedUserName) {
      setUserName(savedUserName);
    }
  }, []);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setDialogOpen(true);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setSelectedProduct(null);
  };

  const selectedProducts = productsData[value] || [];

  return (
    <div className="home-page">
<HomeSlider />
      <HomeCatslider />
      
<section className="py-4 px-4 md:py-6 md:px-6">
        <div className="container mx-auto" style={{ maxWidth: '1400px' }}>

          <div className="flex flex-col md:flex-row items-center justify-between mb-2">
            <div className="w-full md:w-1/2 mb-2 md:mb-0">
              <h2 className="text-xl font-semibold">New Arrivals</h2>
              <p className="text-gray-600 text-sm">Check out our newest arrivals</p>
            </div>
            <div className="w-full md:w-1/2">
              <Tabs
                value={value}
                onChange={handleChange}
                variant="scrollable"
                scrollButtons="auto"
                aria-label="scrollable auto tabs example"
              >
                <Tab label="Electronics" />
                <Tab label="Jewelry" />
                <Tab label="Men's Clothing" />
                <Tab label="Women's Clothing" />
                <Tab label="Kid's Clothing" />
              </Tabs>
            </div>
          </div>
          <ProductSlider items={5} products={selectedProducts} onProductClick={handleProductClick} />
        </div>
      </section>

<section className="py-4 px-4 md:py-6 md:px-6">
        <div className="container mx-auto" style={{ maxWidth: '1400px' }}>
          <Baners items={4} />
        </div>
      </section>

      <section className="py-4 px-4 md:py-6 md:px-6">
        <div className="container mx-auto" style={{ maxWidth: '1400px' }}>
          <div className="flex flex-col md:flex-row items-center justify-between mb-2">
            <div className="w-full md:w-1/2 mb-2 md:mb-0">
              <h2 className="text-xl font-semibold">Featured Products</h2>
              <p className="text-gray-600 text-sm">Check out our featured products</p>
            </div>
          </div>
          <ProductSlider items={5} products={selectedProducts} onProductClick={handleProductClick} />
        </div>
      </section>

      <Dialog open={dialogOpen} onClose={handleDialogClose} maxWidth="lg" fullWidth>
        <DialogTitle className="text-center text-2xl font-bold text-blue-800 bg-gradient-to-r from-blue-100 to-blue-200 py-4">
          Product Gallery
        </DialogTitle>
        <DialogContent className="bg-gradient-to-b from-white to-gray-50">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-6">
            {Object.values(productsData).flat().map((product) => (
              <div key={product.id} className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-32 object-cover rounded-lg mb-2"
                />
                <h3 className="text-sm font-semibold text-gray-800 truncate">{product.name}</h3>
                <p className="text-xs text-gray-600">{product.offer}</p>
              </div>
            ))}
          </div>
        </DialogContent>
        <DialogActions className="justify-center pb-6 bg-gray-100">
          <Button onClick={handleDialogClose} variant="contained" className="bg-red-600 hover:bg-red-700 text-white px-8 py-2 rounded-full">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Home;
