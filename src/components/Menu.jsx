import React, { useState, useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

// Menu data (ដដែល)
const menuData = [
  {
    "id": 1, "name": "Caramel Black Coffee", "category": "coffee", "price": 4.5,
    "image": "https://i.pinimg.com/736x/cc/45/62/cc456290f0e29927de9a91d4524bf516.jpg",
    "description": "Black coffee with delicious caramel flavor", "popular": true
  },
  {
    "id": 2, "name": "Sesame Coffee", "category": "coffee", "price": 4.25,
    "image": "https://i.pinimg.com/736x/9f/d5/c9/9fd5c93f55db19e4969ffc8a7f180f87.jpg",
    "description": "Natural sesame coffee from Laos", "popular": false
  },
  {
    "id": 3, "name": "Caramel Macchiato", "category": "coffee", "price": 5,
    "image": "https://i.pinimg.com/736x/89/6d/1f/896d1fe0d8abed7069424b195ed5f4a9.jpg",
    "description": "Special coffee with caramel and milk", "popular": true
  },
  {
    "id": 4, "name": "Americano", "category": "coffee", "price": 3.75,
    "image": "https://i.pinimg.com/1200x/4c/3b/b1/4c3bb112c6d09dfa4f6c5db2104c25e1.jpg",
    "description": "Classic American black coffee", "popular": false
  },
  {
    "id": 5, "name": "Iced Coffee", "category": "coffee", "price": 4,
    "image": "https://i.pinimg.com/1200x/d9/0b/92/d90b92eb9e99b69f2e30be3b080fe5a2.jpg",
    "description": "Refreshing iced coffee with milk", "popular": true
  },
  {
    "id": 6, "name": "Orange Juice", "category": "juice", "price": 4,
    "image": "https://i.pinimg.com/1200x/f1/4e/70/f14e7007806beed9f34ff9cf733e5e52.jpg",
    "description": "Fresh orange juice with natural vitamins", "popular": true
  },
  {
    "id": 7, "name": "Watermelon Juice", "category": "juice", "price": 3.5,
    "image": "https://i.pinimg.com/1200x/56/27/50/562750b2c8e0b7e680d90a97f0e56b4b.jpg",
    "description": "Sweet and refreshing watermelon juice", "popular": false
  },
  {
    "id": 8, "name": "Mixed Fruit Juice", "category": "juice", "price": 4.5,
    "image": "https://i.pinimg.com/736x/9d/1e/40/9d1e40851b721ad6718997102ec752ea.jpg",
    "description": "Mixed fruit juice with various fruits", "popular": true
  },
  {
    "id": 9, "name": "Chocolate Cake", "category": "dessert", "price": 6.5,
    "image": "https://i.pinimg.com/736x/20/6d/c3/206dc392fafca05ab8111473b6ac598b.jpg",
    "description": "Rich chocolate cake with cream", "popular": true
  },
  {
    "id": 10, "name": "Strawberry Cheesecake", "category": "dessert", "price": 7,
    "image": "https://i.pinimg.com/736x/41/d7/5a/41d75a7415366af077459fe6add16bdf.jpg",
    "description": "Creamy cheesecake with fresh strawberries", "popular": true
  },
  {
    "id": 11, "name": "Tiramisu", "category": "dessert", "price": 6.75,
    "image": "https://i.pinimg.com/736x/fa/76/f1/fa76f1ec051c9af6f4eec65bd819dea2.jpg",
    "description": "Classic Italian tiramisu dessert", "popular": false
  },
  {
    "id": 12, "name": "Macarons", "category": "dessert", "price": 8,
    "image": "https://i.pinimg.com/736x/01/e5/90/01e59037eb25bef694fabc2b70ac7967.jpg",
    "description": "French macarons with various flavors", "popular": true
  },
  {
    "id": 13, "name": "Green Tea", "category": "tea", "price": 3.5,
    "image": "https://i.pinimg.com/736x/13/55/97/135597e6f137f95e4bca05c2588defa8.jpg",
    "description": "Traditional green tea with antioxidants", "popular": false
  },
  {
    "id": 14, "name": "Matcha Latte", "category": "tea", "price": 4.75,
    "image": "https://i.pinimg.com/736x/29/b0/ed/29b0ed68ee088d065deb08d162bac042.jpg",
    "description": "Japanese matcha green tea with milk", "popular": true
  },
  {
    "id": 15, "name": "Thai Milk Tea", "category": "tea", "price": 4.25,
    "image": "https://i.pinimg.com/1200x/60/b4/14/60b414b2aa2c82186542d4dfa89d04f3.jpg",
    "description": "Sweet Thai tea with condensed milk", "popular": true
  },
  {
    "id": 16, "name": "Rainbow Drink", "category": "special", "price": 5.5,
    "image": "https://i.pinimg.com/1200x/01/8f/97/018f972d7455a30e62656737870b3227.jpg",
    "description": "Colorful rainbow special drink", "popular": true
  },
  {
    "id": 17, "name": "Berry Special", "category": "special", "price": 5.25,
    "image": "https://i.pinimg.com/736x/a5/18/66/a518660f23bc441e6780a072ec4c233f.jpg",
    "description": "Mixed berry special drink", "popular": false
  },
  {
    "id": 18, "name": "Strawberry Smoothie", "category": "smoothie", "price": 5,
    "image": "https://i.pinimg.com/736x/a8/f1/72/a8f172715061d4a4e4654c19e67d46e8.jpg",
    "description": "Fresh strawberry smoothie with yogurt", "popular": true
  },
  {
    "id": 19, "name": "Mango Smoothie", "category": "smoothie", "price": 4.75,
    "image": "https://i.pinimg.com/736x/70/03/85/700385d8f2043dcde4b6327561a5a072.jpg",
    "description": "Tropical mango smoothie", "popular": true
  },
  {
    "id": 20, "name": "Mixed Berry Smoothie", "category": "smoothie", "price": 5.5,
    "image": "https://i.pinimg.com/736x/15/0a/5e/150a5e8beae0bdbc3a0e2d8c95c65a2b.jpg",
    "description": "Antioxidant-rich mixed berry smoothie", "popular": false
  },
  {
    "id": 21, "name": "Green Detox Smoothie", "category": "smoothie", "price": 5.25,
    "image": "https://i.pinimg.com/1200x/1e/92/70/1e92708d4c30a0c225cd6e2a8d6aac8b.jpg",
    "description": "Healthy green detox smoothie", "popular": true
  },
  {
    "id": 22, "name": "Chocolate Banana Smoothie", "category": "smoothie", "price": 4.5,
    "image": "https://i.pinimg.com/736x/ea/19/05/ea190524e264733c2269fc9abaa6c203.jpg",
    "description": "Creamy chocolate banana smoothie", "popular": false
  },
  {
    "id": 23, "name": "Tropical Smoothie", "category": "smoothie", "price": 5.75,
    "image": "https://i.pinimg.com/1200x/07/78/4e/07784e2229947c5c8238380b739cb490.jpg",
    "description": "Tropical fruit mix smoothie", "popular": true
  },
  {
    "id": 24, "name": "Coffee Smoothie", "category": "smoothie", "price": 5,
    "image": "https://i.pinimg.com/1200x/b3/6d/27/b36d2753ec2757a8f96601466f9ccab5.jpg",
    "description": "Coffee blended with ice cream", "popular": true
  },
  {
    "id": 25, "name": "Avocado Smoothie", "category": "smoothie", "price": 4.25,
    "image": "https://i.pinimg.com/736x/6e/07/e6/6e07e60868603cfce5327f96449a0566.jpg",
    "description": "Creamy avocado smoothie", "popular": false
  },
  {
    "id": 26, "name": "Peach Smoothie", "category": "smoothie", "price": 4.75,
    "image": "https://i.pinimg.com/736x/2b/bc/18/2bbc1894ce175ade3602341b905d21c5.jpg",
    "description": "Sweet peach smoothie", "popular": true
  },
  {
    "id": 27, "name": "Pina Colada Smoothie", "category": "smoothie", "price": 5.25,
    "image": "https://i.pinimg.com/1200x/6c/23/d2/6c23d296266158322b970233ac274643.jpg",
    "description": "Tropical pina colada flavor smoothie", "popular": true
  }
];

// Categories configuration
const categories = [
  { id: 'all', name: 'ទាំងអស់', icon: '🌟' },
  { id: 'coffee', name: 'កាហ្វេ', icon: '☕' },
  { id: 'tea', name: 'តែ', icon: '🍵' },
  { id: 'juice', name: 'ផ្លែឈើ', icon: '🥤' },
  { id: 'dessert', name: 'បង្អែម', icon: '🍰' },
  { id: 'smoothie', name: 'ស្រូធី', icon: '🥤' },
  { id: 'special', name: 'ពិសេស', icon: '⭐' }
];

// Hero Slides Data
const heroSlides = [
  {
    id: 1,
    image: "https://i.pinimg.com/736x/cc/45/62/cc456290f0e29927de9a91d4524bf516.jpg",
    title: "Caramel Black Coffee",
    description: "ស្វែងរករសជាតិកាហ្វេដ៏ពិសេសនៅកាហ្វេហេវើន"
  },
  {
    id: 2,
    image: "https://i.pinimg.com/736x/89/6d/1f/896d1fe0d8abed7069424b195ed5f4a9.jpg",
    title: "Caramel Macchiato",
    description: "កាហ្វេដ៏ឆ្ងាញ់ជាមួយនឹងការ៉ាមែល និងទឹកដោះគោ"
  },
  {
    id: 3,
    image: "https://i.pinimg.com/736x/41/d7/5a/41d75a7415366af077459fe6add16bdf.jpg",
    title: "Strawberry Cheesecake",
    description: "បង្អែមដ៏ឆ្ងាញ់សម្រាប់អ្នកដែលចូលចិត្តរសជាតិផ្លែឈើ"
  }
];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const { addToCart } = useCart();
  const slideIntervalRef = useRef(null);

  // Filter items based on active category and search term
  const filteredItems = menuData.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Auto slide hero
  useEffect(() => {
    slideIntervalRef.current = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => {
      if (slideIntervalRef.current) {
        clearInterval(slideIntervalRef.current);
      }
    };
  }, []);

  // Handle manual slide change
  const goToSlide = (index) => {
    setCurrentSlide(index);
    // Reset auto slide timer
    if (slideIntervalRef.current) {
      clearInterval(slideIntervalRef.current);
    }
    slideIntervalRef.current = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 5000);
  };

  // Toast notification function
  const showToast = (message) => {
    const toast = document.createElement('div');
    toast.className = 'fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300';
    toast.innerHTML = `
      <div class="flex items-center space-x-2">
        <span>${message}</span>
      </div>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.remove('translate-x-full');
      toast.classList.add('translate-x-0');
    }, 100);
    
    setTimeout(() => {
      toast.classList.add('translate-x-full');
      setTimeout(() => {
        if (document.body.contains(toast)) {
          document.body.removeChild(toast);
        }
      }, 300);
    }, 3000);
  };

  // Handle add to cart
  const handleAddToCart = (item) => {
    addToCart(item);
    showToast(`✅ ${item.name} added to cart!`);
  };

  return (
    <div style={{fontFamily: "Metal, cursive"}} className="min-h-screen bg-amber-50 pt-20">
      
      {/* Hero Slider Section */}
      <section className="relative h-96 overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
              <div className="text-center text-white">
                <h2 className="text-4xl font-bold mb-4">{slide.title}</h2>
                <p className="text-xl">{slide.description}</p>
              </div>
            </div>
          </div>
        ))}
        
        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-amber-500 scale-125' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => goToSlide((currentSlide - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 rounded-full p-2 transition-all duration-300"
        >
          <svg className="w-6 h-6 text-amber-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={() => goToSlide((currentSlide + 1) % heroSlides.length)}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 rounded-full p-2 transition-all duration-300"
        >
          <svg className="w-6 h-6 text-amber-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </section>

      {/* Header Section */}
      <section className="bg-gradient-to-r from-amber-900 to-amber-800 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">មឺនុយកាហ្វេរបស់យើង</h1>
          <p className="text-amber-200 text-xl max-w-2xl mx-auto">
            ស្វែងរកភេសជ្ជៈកាហ្វេដ៏ឆ្ងាញ់ពិសារ និងបង្អែមដែលធ្វើឡើងដោយអ្នកជំនាញ
          </p>
        </div>
      </section>

      {/* Search Bar */}
      <div className="relative flex justify-center mt-8 mb-8">
        <div className="relative">
          <input
            type="text"
            placeholder="ស្វែងរកផលិតផល..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-amber-800 border border-amber-700 text-amber-100 placeholder-amber-300 rounded-full pl-12 pr-6 py-3 w-80 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-200 text-lg"
          />
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
            <svg className="w-6 h-6 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-amber-300 hover:text-amber-100 transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Categories Filter */}
      <section className="py-8 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-5 py-2.5 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 ${
                  activeCategory === category.id
                    ? 'bg-amber-500 text-white shadow-lg'
                    : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                }`}
              >
                <span className="text-lg">{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items Grid */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          {/* Search Results Info */}
          {searchTerm && (
            <div className="text-center mb-8">
              <p className="text-amber-700 text-lg">
                លទ្ធផលស្វែងរកសម្រាប់ "<span className="font-bold">{searchTerm}</span>": 
                <span className="font-bold ml-2">{filteredItems.length} ផលិតផល</span>
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map(item => (
              <div
                key={item.id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-amber-200 overflow-hidden"
              >
                
                {/* Item Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80';
                    }}
                  />
                  
                  {/* Popular Badge */}
                  {item.popular && (
                    <div className="absolute top-3 left-3 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
                      <span>⭐</span>
                      <span>ពេញនិយម</span>
                    </div>
                  )}
                  
                  {/* Price */}
                  <div className="absolute top-3 right-3 bg-white bg-opacity-90 rounded-full w-10 h-10 flex items-center justify-center shadow-md">
                    <span className="text-amber-600 font-bold text-sm">${item.price}</span>
                  </div>
                </div>

                {/* Item Content */}
                <div className="p-5">
                  <h3 className="font-bold text-amber-900 text-lg mb-2 line-clamp-1">{item.name}</h3>
                  
                  <p className="text-amber-600 text-sm mb-4 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>

                  <button
                    onClick={() => handleAddToCart(item)}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-2.5 px-4 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span>បញ្ជាទិញ</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-amber-800 mb-2">
                {searchTerm ? 'មិនមានផលិតផលតាមលក្ខខណ្ឌស្វែងរករបស់អ្នកទេ' : 'មិនមានឥវ៉ាន់ក្នុងប្រភេទនេះទេ'}
              </h3>
              <p className="text-amber-600 mb-6">
                {searchTerm ? 'សូមព្យាយាមស្វែងរកដោយពាក្យផ្សេងទៀត' : 'សូមជ្រើសរើសប្រភេទផ្សេងទៀត'}
              </p>
              <button
                onClick={() => {
                  setActiveCategory('all');
                  setSearchTerm('');
                }}
                className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105"
              >
                មើលឥវ៉ាន់ទាំងអស់
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-amber-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">មិនទាន់ឃើញអ្វីដែលអ្នកកំពុងរកទេ?</h2>
          <p className="text-amber-200 mb-8 text-lg">
            ទាក់ទងមកយើងខ្ញុំ យើងនឹងរៀបចំភេសជ្ជៈពិសេសសម្រាប់អ្នក!
          </p>
          <NavLink
            to="/contact"
            className="bg-amber-500 hover:bg-amber-400 text-amber-900 font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 inline-block"
          >
            ទាក់ទងយើងខ្ញុំ
          </NavLink>
        </div>
      </section>
    </div>
  );
};

export default Menu;