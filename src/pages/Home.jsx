import { Link } from 'react-router-dom';

const Home = () => {
  const featuredSweets = [
    {
      id: 'laddu',
      name: 'Laddu',
      description: 'Delicious round sweets made from flour, ghee, and sugar, often flavored with cardamom and nuts.',
      price: 300,
      image: '/images/ladduimage.jpg',
    },
    {
      id: 'mysorepak',
      name: 'Mysore Pak',
      description: 'Rich and crumbly sweet made from generous amounts of ghee, sugar, and chickpea flour.',
      price: 400,
      image: '/images/mysorepaukimg.jpg',
    },
    {
      id: 'badhushah',
      name: 'Badhushah',
      description: 'Flaky, deep-fried pastry soaked in sugar syrup, with a crispy exterior and soft interior.',
      price: 350,
      image: '/images/badhushahimg.jpg',
    },
    {
      id: 'sweetbeda',
      name: 'Sweet Beda',
      description: 'Traditional sweet made from urad dal, jaggery, and ghee, with a unique flavor and texture.',
      price: 380,
      image: '/images/sweetbeeda.JPG',
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      role: 'Food Blogger',
      content: 'The Mysore Pak here is absolutely divine! The perfect balance of ghee and sweetness takes me back to my childhood.',
      image: '/public/images/chef2.avif',
    },
    {
      id: 2,
      name: 'Anitha',
      role: 'Regular Customer',
      content: 'I order sweets for all my family functions from Nila Tasty Hub. Their quality and taste are unmatched in the city!',
      image: '/public/images/anitha.jpg',
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <div className="relative bg-navy-900 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 py-16 sm:py-20 md:py-24 lg:py-32">
            <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8 md:mt-12">
                <div className="sm:text-left">
                  <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
                    Experience the Taste of
                    <span className="block text-gold-400 mt-4 sm:mt-6">Tradition</span>
                  </h1>
                  <p className="mt-6 text-base text-gray-300 sm:mt-8 sm:text-lg sm:max-w-xl md:text-xl">
                    Indulge in our handcrafted sweets made with authentic recipes and the finest ingredients, bringing you the true essence of Indian desserts.
                  </p>
                  <div className="mt-5 sm:mt-8 sm:flex sm:justify-start gap-4">
                    <div className="rounded-md shadow">
                      <Link
                        to="/menu"
                        className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-navy-900 bg-gold-400 hover:bg-gold-300 md:py-4 md:text-lg md:px-10 transition-colors duration-200"
                      >
                        Order Now
                      </Link>
                    </div>
                    <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
                      <Link
                        to="/about"
                        className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-navy-800 hover:bg-navy-700 md:py-4 md:text-lg md:px-10 transition-colors duration-200"
                      >
                        Learn More
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-10 lg:mt-0 flex items-center">
                <div className="relative mx-auto w-full max-w-md px-4 sm:max-w-xl sm:px-6 lg:px-0">
                  <div className="rounded-2xl overflow-hidden shadow-2xl">
                    <img
                      className="w-full h-56 sm:h-72 md:h-80 object-cover rounded-2xl transition-transform duration-300 hover:scale-105"
                      src="/images/NilaTastyHUb-HD.jpeg"
                      alt="Nila Tasty Hub Specialties"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Sweets */}
      <div className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">Our Specialties</h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
              Handcrafted with love and traditional recipes passed down through generations
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuredSweets.map((sweet) => (
              <div key={sweet.id} className="group relative bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <div className="aspect-w-3 aspect-h-2">
                  <img
                    src={sweet.image}
                    alt={sweet.name}
                    className="w-full h-48 object-cover group-hover:opacity-90 transition-opacity duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-navy-900">{sweet.name}</h3>
                  <p className="mt-2 text-gray-600 text-sm">{sweet.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-bold text-navy-900">₹{sweet.price}</span>
                    <Link
                      to={`/menu#${sweet.id}`}
                      className="text-sm font-medium text-gold-600 hover:text-gold-500 transition-colors"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/menu"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-navy-900 hover:bg-navy-800 transition-colors duration-200"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-gray-50 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">What Our Customers Say</h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-8 rounded-lg shadow-md">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <img
                      className="h-12 w-12 rounded-full"
                      src={testimonial.image}
                      alt={testimonial.name}
                    />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-medium text-navy-900">{testimonial.name}</h4>
                    <p className="text-gold-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-gray-600">"{testimonial.content}"</p>
                <div className="mt-4 flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className="h-5 w-5 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-navy-900">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <span className="block">Ready to satisfy your sweet tooth?</span>
            <span className="block text-gold-400">Order now and get 10% off your first order!</span>
          </h2>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-navy-900 bg-gold-400 hover:bg-gold-300 transition-colors duration-200"
              >
                Order Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
