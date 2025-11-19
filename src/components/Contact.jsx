import React from 'react';
import { NavLink } from 'react-router-dom';

const Contact = () => {
  return (
    <div style={{ fontFamily: "Metal, cursive" }} className="min-h-screen bg-amber-50 pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-amber-900 via-amber-800 to-amber-900 text-white">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-amber-100">
            ទំនាក់ទំនង
          </h1>
          <p className="text-xl md:text-2xl text-amber-200 max-w-3xl mx-auto leading-relaxed">
            សូមទាក់ទងមកយើងខ្ញុំ យើងសូមស្តាប់នូវរាល់មតិយោបល់របស់អ្នក
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-bold text-amber-900 mb-6">
                  ទាក់ទងមកយើង
                </h2>
                <p className="text-lg text-amber-700 leading-relaxed">
                  យើងសូមស្តាប់នូវរាល់មតិយោបល់ និងសំណួររបស់អ្នក។ 
                  ក្រុមការងាររបស់យើងនឹងឆ្លើយតបទៅកាន់អ្នកឆាប់ៗនេះ។
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                {[
                  {
                    icon: "📍",
                    title: "ទីតាំង",
                    content: "ផ្លូវវត្តភ្នំ, រាជធានីភ្នំពេញ",
                    subcontent: "កម្ពុជា"
                  },
                  {
                    icon: "📞",
                    title: "លេខទូរស៍ព្ទ",
                    content: "+855 12 345 678",
                    subcontent: "ចាស់/ថ្មី"
                  },
                  {
                    icon: "✉️",
                    title: "អ៊ីមែល",
                    content: "info@coffeehaven.com",
                    subcontent: "យើងនឹងឆ្លើយតបក្នុងរយៈពេល ២៤ម៉ោង"
                  },
                  {
                    icon: "🕒",
                    title: "ម៉ោងបើក",
                    content: "រៀងរាល់ថ្ងៃ",
                    subcontent: "៦:០០AM - ១០:០០PM"
                  }
                ].map((contact, index) => (
                  <div key={index} className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group">
                    <div className="w-14 h-14 bg-amber-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      <span className="text-2xl">{contact.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-amber-800 mb-2">{contact.title}</h3>
                      <p className="text-amber-700 font-medium">{contact.content}</p>
                      <p className="text-amber-600 text-sm mt-1">{contact.subcontent}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Media */}
              <div className="pt-6">
                <h3 className="text-2xl font-bold text-amber-800 mb-4">តាមដានយើង</h3>
                <div className="flex space-x-4">
                  {[
                    { icon: "📘", name: "Facebook", color: "hover:bg-blue-500" },
                    { icon: "📷", name: "Instagram", color: "hover:bg-pink-500" },
                    { icon: "📱", name: "Telegram", color: "hover:bg-blue-400" },
                    { icon: "🐦", name: "Twitter", color: "hover:bg-blue-300" }
                  ].map((social, index) => (
                    <button
                      key={index}
                      className={`w-14 h-14 bg-amber-100 ${social.color} rounded-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg group`}
                      title={social.name}
                    >
                      <span className="text-2xl group-hover:text-white transition-colors duration-300">{social.icon}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <h2 className="text-3xl font-bold text-amber-800 mb-2">ផ្ញើសារមកយើង</h2>
              <p className="text-amber-600 mb-8">យើងនឹងឆ្លើយតបទៅកាន់អ្នកឆាប់តាមដែលអាចធ្វើបាន</p>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-amber-700 mb-2">
                      ឈ្មោះ *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
                      placeholder="បញ្ចូលឈ្មោះរបស់អ្នក"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-amber-700 mb-2">
                      អ៊ីមែល *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
                      placeholder="បញ្ចូលអ៊ីមែលរបស់អ្នក"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-amber-700 mb-2">
                    ប្រធានបទ *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
                    placeholder="បញ្ចូលប្រធានបទ"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-amber-700 mb-2">
                    សារ *
                  </label>
                  <textarea
                    required
                    rows="6"
                    className="w-full px-4 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300 resize-none"
                    placeholder="បញ្ចូលសាររបស់អ្នក..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                >
                  <span className="flex items-center justify-center gap-2">
                    ផ្ញើសារ
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-amber-100">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-amber-900 mb-4">
              ទីតាំងហាងរបស់យើង
            </h2>
            <p className="text-xl text-amber-700">
              មកទស្សនាហាងរបស់យើងនៅទីតាំងដ៏ស្រស់ស្អាតនេះ
            </p>
          </div>

          {/* Map Placeholder */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="h-96 bg-gradient-to-br from-amber-200 to-amber-300 relative flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📍</span>
                </div>
                <h3 className="text-2xl font-bold text-amber-900 mb-2">Coffee Haven</h3>
                <p className="text-amber-700">ផ្លូវវត្តភ្នំ, រាជធានីភ្នំពេញ</p>
                <p className="text-amber-600">កម្ពុជា</p>
              </div>
              
              {/* Map Overlay Instructions */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <p className="text-amber-700 text-sm">
                  🗺️ ផែនទីជាក់ស្តែងនឹងត្រូវបានបង្ហាញនៅទីនេះ
                </p>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {[
              {
                icon: "🚗",
                title: "កន្លែងចតរថយន្ត",
                description: "មានកន្លែងចតរថយន្តឥតគិតថ្លៃសម្រាប់អតិថិជន"
              },
              {
                icon: "♿",
                title: "សម្រាប់អ្នកពិការ",
                description: "មានការចូលដំណើរការសម្រាប់អ្នកពិការ"
              },
              {
                icon: "🛵",
                title: "ការដឹកជញ្ជូន",
                description: "សេវាកម្មដឹកជញ្ជូនតាមផ្ទះឥតគិតថ្លៃ"
              }
            ].map((feature, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{feature.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-amber-800 mb-2">{feature.title}</h3>
                <p className="text-amber-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-500 to-amber-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ត្រៀមខ្លួនជាមួយកាហ្វេដ៏ឆ្ងាញ់ហើយឬនៅ?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            មកទស្សនាហាងរបស់យើង ឬបញ្ជាទិញតាមអនឡាញឥឡូវនេះ
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <NavLink
              to="/menu"
              className="bg-white text-amber-600 hover:bg-amber-50 font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
            >
              មើលម៉ឺនុយ
            </NavLink>
            <NavLink
              to="/"
              className="border-2 border-white text-white hover:bg-white hover:text-amber-600 font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105"
            >
              ទំព័រដើម
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;