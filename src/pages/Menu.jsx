import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiPlus, FiMinus } from 'react-icons/fi';

const Menu = () => {
  const [sweets, setSweets] = useState([]);
  const [selectedSweet, setSelectedSweet] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeCategory, setActiveCategory] = useState('all');
  const { addToCart } = useCart();

  useEffect(() => {
    // In a real app, this would be an API call
    const menuItems = [
      {
        id: 'laddu',
        name: 'Laddu',
        description: 'Delicious round sweets made from flour, ghee, and sugar, often flavored with cardamom and nuts.',
        price: 350,
        image: '/images/ladduimage.jpg',
        category: 'popular',
        ingredients: ['Chickpea flour', 'Ghee', 'Sugar', 'Cardamom', 'Cashews', 'Raisins'],
        weight: '500g',
        shelfLife: '15 days'
      },
      {
        id: 'mysorepak',
        name: 'Mysore Pak',
        description: 'Rich and crumbly sweet made from generous amounts of ghee, sugar, and chickpea flour.',
        price: 450,
        image: '/images/mysorepaukimg.jpg',
        category: 'popular',
        ingredients: ['Chickpea flour', 'Ghee', 'Sugar', 'Cardamom'],
        weight: '500g',
        shelfLife: '20 days'
      },
      {
        id: 'badhushah',
        name: 'Badhushah',
        description: 'Flaky, deep-fried pastry soaked in sugar syrup, with a crispy exterior and soft interior.',
        price: 400,
        image: '/images/badhushahimg.jpg',
        category: 'popular',
        ingredients: ['All-purpose flour', 'Ghee', 'Yogurt', 'Sugar', 'Cardamom'],
        weight: '500g',
        shelfLife: '10 days'
      },
      {
        id: 'sweetbeda',
        name: 'Sweet Beda',
        description: 'Traditional sweet made from urad dal, jaggery, and ghee, with a unique flavor and texture.',
        price: 380,
        image: '/images/sweetbeeda.JPG',
        category: 'traditional',
        ingredients: ['Urad dal', 'Jaggery', 'Ghee', 'Cardamom'],
        weight: '500g',
        shelfLife: '25 days'
      },
      {
        id: 'kajukatli',
        name: 'Kaju Katli',
        description: 'Diamond-shaped cashew fudge with a rich, melt-in-mouth texture and delicate sweetness.',
        price: 600,
        image: '/images/kaju-katli-sweets.jpg',
        category: 'premium',
        ingredients: ['Cashews', 'Sugar', 'Ghee', 'Cardamom'],
        weight: '250g',
        shelfLife: '30 days'
      },
      {
        id: 'gulabjamun',
        name: 'Gulab Jamun',
        description: 'Soft, spongy milk-solid dumplings soaked in rose-flavored sugar syrup.',
        price: 320,
        image: '/images/gulab-jamun-featured.webp',
        category: 'popular',
        ingredients: ['Khoya', 'Milk powder', 'Flour', 'Sugar', 'Rose water', 'Cardamom'],
        weight: '500g',
        shelfLife: '1 week (refrigerated)'
      },
      {
        id: 'rasmalai',
        name: 'Rasmalai',
        description: 'Soft cottage cheese patties soaked in sweet, creamy milk flavored with cardamom and saffron.',
        price: 420,
        image: '/images/rasmalai.jpg',
        category: 'premium',
        ingredients: ['Paneer', 'Milk', 'Sugar', 'Saffron', 'Cardamom', 'Pistachios'],
        weight: '500g',
        shelfLife: '3 days (refrigerated)'
      },
      {
        id: 'jalebi',
        name: 'Jalebi',
        description: 'Crispy, coiled sweet made from fermented batter, deep-fried and soaked in sugar syrup.',
        price: 280,
        image: '/images/jalebi.jpg',
        category: 'traditional',
        ingredients: ['All-purpose flour', 'Yogurt', 'Saffron', 'Sugar', 'Cardamom'],
        weight: '500g',
        shelfLife: '3 days'
      }
    ];

    setSweets(menuItems);
  }, []);

  const filteredSweets = activeCategory === 'all' 
    ? sweets 
    : sweets.filter(sweet => sweet.category === activeCategory);

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'popular', name: 'Most Popular' },
    { id: 'traditional', name: 'Traditional Favorites' },
    { id: 'premium', name: 'Premium Selection' }
  ];

  const openModal = (sweet) => {
    setSelectedSweet(sweet);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedSweet(null);
    document.body.style.overflow = 'unset';
  };

  const handleAddToCart = () => {
    if (selectedSweet) {
      addToCart({
        id: selectedSweet.id,
        name: selectedSweet.name,
        price: selectedSweet.price,
        image: selectedSweet.image,
        quantity: quantity
      });
      closeModal();
    }
  };

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-navy-900">
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover opacity-20"
            src="/images/menu-hero.jpg"
            alt="Assorted sweets"
          />
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Our Sweet Selection
          </h1>
          <p className="mt-6 text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our wide range of traditional and contemporary sweets, each made with love and the finest ingredients.
          </p>
        </div>
      </div>

      {/* Menu Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === category.id
                  ? 'bg-navy-900 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSweets.map((sweet) => (
            <div key={sweet.id} className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-w-3 aspect-h-2">
                <img
                  src={sweet.image}
                  alt={sweet.name}
                  className="w-full h-64 object-cover group-hover:opacity-90 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <button
                    onClick={() => openModal(sweet)}
                    className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gold-500 hover:bg-gold-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500 transition-colors"
                  >
                    <FiShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-semibold text-gray-900">{sweet.name}</h3>
                  <span className="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium bg-gold-100 text-gold-800">
                    ₹{sweet.price}
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-600 line-clamp-2">{sweet.description}</p>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-xs text-gray-500">{sweet.weight}</span>
                  <button
                    onClick={() => openModal(sweet)}
                    className="text-sm font-medium text-gold-600 hover:text-gold-500 transition-colors"
                  >
                    View details →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedSweet && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" onClick={closeModal}>
              <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
            </div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mt-3 text-center sm:mt-0 sm:text-left w-full">
                    <div className="flex justify-between items-start">
                      <h3 className="text-2xl leading-6 font-semibold text-gray-900 mb-4">
                        {selectedSweet.name}
                      </h3>
                      <button
                        onClick={closeModal}
                        className="text-gray-400 hover:text-gray-500 focus:outline-none"
                      >
                        <span className="sr-only">Close</span>
                        <svg
                          className="h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <img
                          src={selectedSweet.image}
                          alt={selectedSweet.name}
                          className="w-full h-64 object-cover rounded-lg"
                        />
                      </div>
                      <div>
                        <p className="text-gray-600 mb-4">{selectedSweet.description}</p>
                        
                        <div className="mt-4">
                          <h4 className="text-sm font-medium text-gray-900">Ingredients:</h4>
                          <ul className="mt-2 text-sm text-gray-600 list-disc list-inside">
                            {selectedSweet.ingredients.map((ingredient, index) => (
                              <li key={index}>{ingredient}</li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="mt-4 grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-500">Weight:</p>
                            <p className="text-sm font-medium text-gray-900">{selectedSweet.weight}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Shelf Life:</p>
                            <p className="text-sm font-medium text-gray-900">{selectedSweet.shelfLife}</p>
                          </div>
                        </div>
                        
                        <div className="mt-6 flex items-center justify-between">
                          <div className="flex items-center border border-gray-300 rounded-md">
                            <button
                              onClick={decrementQuantity}
                              className="px-3 py-1 text-gray-600 hover:bg-gray-100 focus:outline-none"
                            >
                              <FiMinus className="h-4 w-4" />
                            </button>
                            <span className="px-4 py-1 text-gray-900">{quantity}</span>
                            <button
                              onClick={incrementQuantity}
                              className="px-3 py-1 text-gray-600 hover:bg-gray-100 focus:outline-none"
                            >
                              <FiPlus className="h-4 w-4" />
                            </button>
                          </div>
                          <span className="text-xl font-bold text-gray-900">
                            ₹{selectedSweet.price * quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-gold-500 text-base font-medium text-white hover:bg-gold-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500 sm:ml-3 sm:w-auto sm:text-sm transition-colors"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Menu;
