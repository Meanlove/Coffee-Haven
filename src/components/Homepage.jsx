import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

const Homepage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Coffee Haven",
      subtitle: "ស្វាគមន៍ការមកកាន់ហាងកាហ្វេដែលល្អឥតខ្ចោះ",
      description: "សោយសារជាតិកាហ្វេបុរាណដែលមានគុណភាពខ្ពស់",
    },
    {
      image:
        "https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2061&q=80",
      title: "Premium Roasts",
      subtitle: "កាហ្វេឆ្ងាញ់ពិសារពីគ្រឿងផ្សំថ្នូរ",
      description: "ជ្រើសរើសកាហ្វេពីប្រភពដើមដែលល្អបំផុត",
    },
    {
      image:
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2047&q=80",
      title: "Cozy Atmosphere",
      subtitle: "បរិស្ថានក្ដីក្ដីសម្រាប់ការសម្រាក",
      description: "សំរកគំនិតនៅកន្លែងដ៏ស្រស់ស្អាតរបស់យើង",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div
      style={{ fontFamily: "Metal, cursive" }}
      className="w-full min-h-screen pt-20"
    >
      {/* Hero Slider */}
      <section className="relative h-screen overflow-hidden bg-amber-900">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transform transition-transform duration-7000 hover:scale-105"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50"></div>
            </div>

            {/* Content with Animation */}
            <div className="relative z-20 flex items-center justify-center h-full text-center text-white px-4">
              <div className="max-w-4xl transform transition-all duration-1000 hover:scale-105">
                <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 tracking-tight transform transition-transform duration-500 hover:scale-110">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl mb-4 font-light opacity-90 hover:opacity-100 transition-opacity duration-300">
                  {slide.subtitle}
                </p>
                <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed opacity-80 hover:opacity-100 transition-opacity duration-300">
                  {slide.description}
                </p>

                {/* CTA Buttons with Hover Effects */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <NavLink to="/menu" className="group bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 py-4 rounded-full text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-amber-600/25 border-2 border-amber-600 hover:border-amber-500">
                    <span className="flex items-center gap-2">
                      មើលម៉ឺនុយ
                      <svg
                        className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </span>
                  </NavLink>
                  <button className="group border-2 border-white text-white hover:bg-white hover:text-amber-900 font-bold px-8 py-4 rounded-full text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
                    <span className="flex items-center gap-2">
                      ស្វែងយល់ព័ត៌មាន
                      <svg
                        className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows with Hover */}
        <button
          onClick={prevSlide}
          className="group absolute left-4 top-1/2 transform -translate-y-1/2 z-30 bg-black/50 hover:bg-black/70 text-white p-4 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-2xl"
        >
          <svg
            className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="group absolute right-4 top-1/2 transform -translate-y-1/2 z-30 bg-black/50 hover:bg-black/70 text-white p-4 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-2xl"
        >
          <svg
            className="w-6 h-6 transform group-hover:translate-x-1 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        {/* Slide Indicators with Hover */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`group relative rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-amber-400 w-8 scale-110"
                  : "bg-white/50 hover:bg-white/80 w-3 hover:scale-125"
              }`}
              style={{ height: "12px" }}
            >
              <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/75 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                Slide {index + 1}
              </span>
            </button>
          ))}
        </div>

        {/* Scroll Down Indicator with Animation */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30 animate-bounce hover:animate-pulse cursor-pointer">
          <div className="bg-black/50 hover:bg-black/70 rounded-full p-2 transition-all duration-300 hover:scale-110">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Featured Products Section with Enhanced Design */}
      {/* Featured Products Section with Enhanced Design */}
<section className="py-20 bg-gradient-to-b from-amber-50 to-amber-100">
  <div className="max-w-7xl mx-auto px-4">
    <h2 className="text-4xl md:text-5xl text-amber-900 text-center mb-4">
      ផលិតផលពេញនិយម
    </h2>
    <p className="text-amber-600 text-center mb-12 text-lg max-w-2xl mx-auto">
      ស្វែងយល់ពីប្រភេទកាហ្វេដែលពេញនិយមបំផុតរបស់យើង
    </p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Product 1 - Matcha */}
      <div className="group bg-white rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-4 border-2 border-transparent hover:border-green-300 overflow-hidden">
        {/* Large Image Container */}
        <div className="h-80 overflow-hidden relative">
          <img
            src="https://i.pinimg.com/736x/fb/72/34/fb72349b2137bcdd68c4a4194e3ca5f9.jpg"
            alt="Matcha"
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          {/* Price Badge */}
          <div className="absolute top-4 right-4 bg-amber-500 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
            $4.50
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <h3 className="text-3xl font-bold text-amber-800 text-center mb-4 group-hover:text-amber-900 transition-colors duration-300">
            Matcha
          </h3>
          <p className="text-amber-600 text-center mb-6 leading-relaxed text-lg">
            តែម៉ាចាពណ៌បៃតងដែលមានឱជារសឈ្ងុយ និងផ្តល់សុខភាព
          </p>
          <button className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
            <span className="flex items-center justify-center gap-2">
              បញ្ជាទិញឥវ៉ាន់
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      {/* Product 2 - កាហ្វេទឹកដោះគោ */}
      <div className="group bg-white rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-4 border-2 border-transparent hover:border-amber-300 overflow-hidden">
        {/* Large Image Container */}
        <div className="h-80 overflow-hidden relative">
          <img
            src="https://i.pinimg.com/1200x/a1/d2/79/a1d2794c36748e771cb902b3b51ab12a.jpg"
            alt="កាហ្វេទឹកដោះគោ"
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          {/* Price Badge */}
          <div className="absolute top-4 right-4 bg-amber-500 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
            $4.25
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <h3 className="text-3xl font-bold text-amber-800 text-center mb-4 group-hover:text-amber-900 transition-colors duration-300">
            កាហ្វេទឹកដោះគោ
          </h3>
          <p className="text-amber-600 text-center mb-6 leading-relaxed text-lg">
            កាហ្វេដែលលាយជាមួយទឹកដោះគោធម្មជាតិពីកសិករ
          </p>
          <button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
            <span className="flex items-center justify-center gap-2">
              បញ្ជាទិញឥវ៉ាន់
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </span>
          </button>
        </div>
      </div>

      {/* Product 3 - កាហ្វេតែ */}
      <div className="group bg-white rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-4 border-2 border-transparent hover:border-amber-300 overflow-hidden">
        {/* Large Image Container */}
        <div className="h-80 overflow-hidden relative">
          <img
            src="https://i.pinimg.com/736x/ad/37/40/ad3740b9af3a9647c3c8b0ea1dc141f3.jpg"
            alt="កាហ្វេតែ"
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          {/* Price Badge */}
          <div className="absolute top-4 right-4 bg-amber-500 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
            $3.00
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <h3 className="text-3xl font-bold text-amber-800 text-center mb-4 group-hover:text-amber-900 transition-colors duration-300">
            កាហ្វេតែ
          </h3>
          <p className="text-amber-600 text-center mb-6 leading-relaxed text-lg">
            តែពណ៌បៃតងដែលមានឱជារសឈ្ងុយ និងផ្តល់សុខភាព
          </p>
          <button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
            <span className="flex items-center justify-center gap-2">
              បញ្ជាទិញឥវ៉ាន់
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Stats Section with Hover Effects */}
      <section className="py-20 bg-gradient-to-r from-amber-900 via-amber-800 to-amber-900 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { number: "50+", label: "ប្រភេទកាហ្វេ" },
              { number: "10+", label: "ឆ្នាំបទពិសោធន៍" },
              { number: "1000+", label: "អតិថិជនពេញចិត្ត" },
            ].map((stat, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-amber-800/30 hover:bg-amber-700/50 transition-all duration-500 transform hover:scale-105 border border-amber-600/30 hover:border-amber-400/50"
              >
                <div className="text-5xl font-bold text-amber-400 mb-3 transform group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-amber-200 text-lg group-hover:text-amber-100 transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Footer Section */}
<footer className="bg-gradient-to-b from-amber-900 to-amber-950 text-white pt-16 pb-8">
  <div className="max-w-7xl mx-auto px-4">
    {/* Main Footer Content */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
      {/* Brand Column */}
      <div className="lg:col-span-1">
        <div className="flex items-center gap-3 mb-6">
          <div className="relative">
                  <img
                    src="https://i.pinimg.com/736x/f8/40/38/f84038a011ac094001b82a371e7c0ff2.jpg"
                    alt="Coffee Haven Logo"
                    className="h-14 w-14 rounded-full object-cover border-4 border-amber-200 shadow-lg hover:scale-105 transition-transform duration-300"
                  />
                </div>
          <h3 className="text-2xl font-bold text-amber-400">Coffee</h3>
          <h3 className="text-2xl font-bold text-amber-100">Haven</h3>
        </div>
        <p className="text-amber-200 mb-6 leading-relaxed">
          ហាងកាហ្វេបុរាណដែលផ្តល់នូវកាហ្វេដ៏ឆ្ងាញ់ពិសារ និងបរិស្ថានក្តីក្តីសម្រាប់ការសម្រាកនៅពេលរសៀល។
        </p>
        <div className="flex space-x-4">
          {[
            { icon: "📘", label: "Facebook" },
            { icon: "📷", label: "Instagram" },
            { icon: "📱", label: "Telegram" }
          ].map((social, index) => (
            <button
              key={index}
              className="w-12 h-12 bg-amber-800 hover:bg-amber-700 rounded-xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
              title={social.label}
            >
              <span className="text-xl">{social.icon}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="text-xl font-bold text-amber-100 mb-6 pb-2 border-b-2 border-amber-700">
          ទំព័ររហ័ស
        </h4>
        <ul className="space-y-3">
          {[
            { name: "ទំព័រដើម", path: "/" },
            { name: "ម៉ឺនុយ", path: "/menu" },
            { name: "អំពីយើង", path: "/about" },
            { name: "ទំនាក់ទំនង", path: "/contact" },
            { name: "កន្ត្រក", path: "/cart" }
          ].map((link, index) => (
            <li key={index}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `block py-2 px-3 rounded-lg transition-all duration-300 hover:bg-amber-800 hover:translate-x-2 ${
                    isActive ? "bg-amber-700 text-amber-100" : "text-amber-300 hover:text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Contact Info */}
      <div>
        <h4 className="text-xl font-bold text-amber-100 mb-6 pb-2 border-b-2 border-amber-700">
          ទំនាក់ទំនង
        </h4>
        <div className="space-y-4">
          {[
            {
              icon: "📍",
              text: "ផ្លូវវត្តភ្នំ, រាជធានីភ្នំពេញ",
              subtext: "កម្ពុជា"
            },
            {
              icon: "📞",
              text: "+855 12 345 678",
              subtext: "ចាស់/ថ្មី"
            },
            {
              icon: "✉️",
              text: "info@coffeehaven.com",
              subtext: "អ៊ីមែល"
            },
            {
              icon: "🕒",
              text: "រៀងរាល់ថ្ងៃ",
              subtext: "៦:០០AM - ១០:០០PM"
            }
          ].map((contact, index) => (
            <div key={index} className="flex items-start space-x-3 group">
              <div className="w-10 h-10 bg-amber-800 rounded-lg flex items-center justify-center group-hover:bg-amber-700 transition-colors duration-300 mt-1">
                <span className="text-lg">{contact.icon}</span>
              </div>
              <div>
                <p className="text-amber-100 font-medium">{contact.text}</p>
                <p className="text-amber-400 text-sm">{contact.subtext}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div>
        <h4 className="text-xl font-bold text-amber-100 mb-6 pb-2 border-b-2 border-amber-700">
          ព័ត៌មានថ្មី
        </h4>
        <p className="text-amber-200 mb-4">
          ជាវឥឡូវនេះដើម្បីទទួលបានព័ត៌មានការបញ្ចុះតម្លៃ និងផលិតផលថ្មីៗ។
        </p>
        <div className="space-y-3">
          <input
            type="email"
            placeholder="អាសយដ្ឋានអ៊ីមែលរបស់អ្នក..."
            className="w-full px-4 py-3 bg-amber-800 border border-amber-700 rounded-xl text-white placeholder-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
          />
          <button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
            <span className="flex items-center justify-center gap-2">
              ជាវឥឡូវ
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>

    {/* Divider */}
    <div className="border-t border-amber-800 my-8"></div>

    {/* Bottom Footer */}
    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
      {/* Copyright */}
      <div className="text-amber-400 text-center md:text-left">
        <p className="flex items-center justify-center md:justify-start gap-2">
          <span>© 2024 Coffee Haven. រក្សាសិទ្ធិគ្រប់យ៉ាង។</span>
          <span className="hidden md:inline">|</span>
          <span className="hidden md:inline">ធ្វើដោយចិត្ត</span>
        </p>
      </div>

      {/* Additional Links */}
      <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-amber-400">
        {[
          { name: "លក្ខខណ្ឌ", path: "/terms" },
          { name: "ភាពឯកជន", path: "/privacy" },
          { name: "គោលការណ៍", path: "/policy" }
        ].map((link, index) => (
          <NavLink
            key={index}
            to={link.path}
            className="hover:text-amber-300 transition-colors duration-300 px-2 py-1 rounded"
          >
            {link.name}
          </NavLink>
        ))}
      </div>
    </div>

    {/* Payment Methods */}
    <div className="mt-8 pt-6 border-t border-amber-800">
      <p className="text-amber-400 text-center mb-4">វិធីសាស្ត្រទូទាត់</p>
      <div className="flex justify-center space-x-4">
        {[
          "💳", "📱", "🏦", "🔗", "💰"
        ].map((method, index) => (
          <div
            key={index}
            className="w-12 h-8 bg-amber-800 rounded-lg flex items-center justify-center hover:bg-amber-700 transition-colors duration-300"
            title={`Payment Method ${index + 1}`}
          >
            <span className="text-sm">{method}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
</footer>
    </div>
  );
};

export default Homepage;
