import React, { useState } from 'react';

const About = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Feedback submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', message: '' });
    alert('Thank you for your feedback!');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-blue-600">About Us</h1>

        {/* Description Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Welcome to Our E-Commerce Store</h2>
          <div className="bg-gray-50 p-6 rounded-lg shadow-md">
            <p className="text-gray-700 mb-4">
              Welcome to our premier e-commerce platform, your ultimate destination for quality products and exceptional shopping experiences. Founded with a passion for connecting customers with the best in fashion, electronics, jewelry, and more, we strive to make online shopping seamless, enjoyable, and rewarding.
            </p>
            <p className="text-gray-700 mb-4">
              Our mission is to provide a diverse range of high-quality products at competitive prices, ensuring that every customer finds exactly what they're looking for. From the latest electronics and trendy fashion to exquisite jewelry and essential accessories, our curated collection caters to all your needs and preferences.
            </p>
            <p className="text-gray-700 mb-4">
              We are committed to delivering exceptional customer service, fast and reliable shipping, and a secure shopping environment. Our team works tirelessly to bring you the latest trends, innovative products, and unbeatable deals, making your shopping journey memorable and hassle-free.
            </p>
            <p className="text-gray-700">
              Thank you for choosing us as your trusted shopping partner. We look forward to serving you and exceeding your expectations with every purchase.
            </p>
          </div>
        </section>

        {/* Feedback Form Section */}
        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">We Value Your Feedback</h2>
          <div className="bg-white p-6 rounded-lg shadow-md border">
            <p className="text-gray-600 mb-6">
              Your opinions matter to us! Please share your thoughts, suggestions, or any questions you have about our products and services.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-vertical"
                  placeholder="Share your feedback, suggestions, or questions..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200"
              >
                Submit Feedback
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
