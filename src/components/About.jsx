import { NavLink } from 'react-router-dom';

const About = () => {
  return (
    <div style={{ fontFamily: "Metal, cursive" }} className="min-h-screen bg-amber-50 pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-amber-900 via-amber-800 to-amber-900 text-white">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-amber-100">
            អំពីយើង
          </h1>
          <p className="text-xl md:text-2xl text-amber-200 max-w-3xl mx-auto leading-relaxed">
            ស្វាគមន៍ការមកកាន់ Coffee Haven - កន្លែងដែលកាហ្វេជួបជាមួយនឹងភាពស្នេហា
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative group">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2047&q=80"
                  alt="Coffee Shop Interior"
                  className="w-full h-96 object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-amber-500 rounded-2xl transform rotate-12 shadow-xl"></div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-6">
                រឿងរ៉ាវរបស់យើង
              </h2>
              <p className="text-lg text-amber-700 leading-relaxed">
                ចាប់ផ្ដើមពីឆ្នាំ ២០១០, Coffee Haven បានក្លាយជាកន្លែងដ៏ពិសេសសម្រាប់អ្នកដែលចូលចិត្តកាហ្វេ។ 
                យើងផ្តល់នូវកាហ្វេដែលមានគុណភាពខ្ពស់ពីប្រភពដើមដែលប្រសើរបំផុត។
              </p>
              <p className="text-lg text-amber-700 leading-relaxed">
                បទពិសោធន៍របស់យើងមិនត្រឹមតែអំពីកាហ្វេប៉ុណ្ណោះទេ តែវាជាបទពិសោធន៍ដ៏ពិសេសនៃការរស់នៅ។ 
                រាល់ពែងកាហ្វេត្រូវបានធ្វើឡើងដោយស្នេហា និងការយកចិត្តទុកដាក់។
              </p>
              
              {/* Stats */}
              <div className="grid grid-cols-2 gap-6 pt-6">
                {[
                  { number: "14+", label: "ឆ្នាំបទពិសោធន៍" },
                  { number: "50+", label: "ប្រភេទកាហ្វេ" },
                  { number: "10k+", label: "អតិថិជនពេញចិត្ត" },
                  { number: "5", label: "សាខានៅទូទាំងប្រទេស" }
                ].map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-amber-100 rounded-2xl hover:bg-amber-200 transition-colors duration-300">
                    <div className="text-2xl font-bold text-amber-800">{stat.number}</div>
                    <div className="text-amber-600 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-amber-100">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
              តម្លៃរបស់យើង
            </h2>
            <p className="text-xl text-amber-700 max-w-2xl mx-auto">
              អ្វីដែលធ្វើអោយ Coffee Haven ក្លាយជាកន្លែងពិសេស
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🌱",
                title: "គុណភាព",
                description: "យើងជ្រើសរើសគ្រឿងផ្សំដែលមានគុណភាពខ្ពស់បំផុតពីកសិករដែលយើងទុកចិត្ត។"
              },
              {
                icon: "❤️",
                title: "ស្នេហា",
                description: "រាល់ពែងកាហ្វេត្រូវបានធ្វើឡើងដោយស្នេហា និងការយកចិត្តទុកដាក់យ៉ាងខ្ពស់។"
              },
              {
                icon: "🤝",
                title: "សហគមន៍",
                description: "យើងជួយគាំទ្រកសិករក្នុងតំបន់ និងចូលរួមក្នុងសកម្មភាពសហគមន៍។"
              }
            ].map((value, index) => (
              <div key={index} className="group text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="w-20 h-20 bg-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">{value.icon}</span>
                </div>
                <h3 className="text-2xl font-bold text-amber-800 mb-4">{value.title}</h3>
                <p className="text-amber-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
              ក្រុមរបស់យើង
            </h2>
            <p className="text-xl text-amber-700 max-w-2xl mx-auto">
              មនុស្សដែលមានជំនាញ និងចិត្តស្នេហាកាហ្វេ
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "ស៊ីវ៉ាន់",
                role: "ម្ចាស់ហាង",
                image: "👨‍💼"
              },
              {
                name: "ម៉ាលីស",
                role: "អ្នកធ្វើកាហ្វេ",
                image: "👨‍🍳"
              },
              {
                name: "សោភា",
                role: "អ្នករៀបចំ",
                image: "👩‍🍳"
              },
              {
                name: "រិទ្ធិ",
                role: "អ្នកផ្គត់ផ្គង់",
                image: "👨‍🌾"
              }
            ].map((member, index) => (
              <div key={index} className="group text-center p-6 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="w-32 h-32 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-5xl">{member.image}</span>
                </div>
                <h3 className="text-xl font-bold text-amber-800 mb-2">{member.name}</h3>
                <p className="text-amber-600 mb-4">{member.role}</p>
                <div className="flex justify-center space-x-3">
                  {["📱", "✉️"].map((icon, i) => (
                    <button key={i} className="w-10 h-10 bg-amber-100 hover:bg-amber-200 rounded-xl flex items-center justify-center transition-colors duration-300">
                      <span className="text-lg">{icon}</span>
                    </button>
                  ))}
                </div>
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
              to="/contact"
              className="border-2 border-white text-white hover:bg-white hover:text-amber-600 font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105"
            >
              ទំនាក់ទំនង
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;