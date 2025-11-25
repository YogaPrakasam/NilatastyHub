import { FiAward, FiHeart, FiShield, FiUsers, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';

const About = () => {
  const features = [
    {
      icon: <FiAward className="h-8 w-8 text-gold-500" />,
      title: 'Premium Quality',
      description: 'We use only the finest ingredients to ensure every sweet meets our high standards of quality and taste.'
    },
    {
      icon: <FiHeart className="h-8 w-8 text-gold-500" />,
      title: 'Made with Love',
      description: 'Each sweet is prepared with care and passion, following traditional recipes with a touch of modern perfection.'
    },
    {
      icon: <FiShield className="h-8 w-8 text-gold-500" />,
      title: 'Hygienic & Safe',
      description: 'We maintain the highest standards of hygiene and food safety in our preparation and packaging processes.'
    },
    {
      icon: <FiUsers className="h-8 w-8 text-gold-500" />,
      title: 'Customer First',
      description: 'Your satisfaction is our priority. We strive to exceed your expectations with every order.'
    }
  ];

  const teamMembers = [
    {
      name: 'Rajesh Kumar',
      role: 'Master Chef',
      image: '/images/chef1.jpg',
      bio: 'With over 20 years of experience in traditional sweet making, Chef Rajesh brings authenticity to every recipe.'
    },
    {
      name: 'Sharma',
      role: 'Pastry Chef',
      image: '/images/chef2.avif',
      bio: 'A creative force in our kitchen, Chef Priya specializes in innovative sweet creations that delight our customers.'
    },
    {
      name: 'Arun Mehta',
      role: 'Quality Control',
      image: '/images/chef3.webp',
      bio: 'Ensuring every sweet that leaves our kitchen meets our rigorous quality standards.'
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-navy-900">
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover opacity-20"
            src="/images/about-hero.jpg"
            alt="Assorted sweets"
          />
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Our Sweet Story
          </h1>
          <p className="mt-6 text-xl text-gray-300 max-w-3xl mx-auto">
            Tradition, passion, and the finest ingredients come together to create the perfect sweets for every occasion.
          </p>
        </div>
      </div>

      {/* Our Story */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-gold-600 font-semibold tracking-wide uppercase">Our Journey</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              A Legacy of Sweetness
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
              Founded in 2010, Nila Tasty Hub began as a small family-owned sweet shop with a passion for traditional Indian sweets. 
              Today, we've grown into a beloved brand known for quality, authenticity, and innovation in sweet making.
            </p>
          </div>

          <div className="mt-20">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div className="relative h-64 bg-gray-100 rounded-lg overflow-hidden sm:h-80 lg:h-full">
                <img
                  src="/images/sweets.jpeg"
                  alt="Our kitchen"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:py-8">
                <h3 className="text-2xl font-bold text-gray-900">Our Philosophy</h3>
                <p className="mt-4 text-gray-600">
                  At Nila Tasty Hub, we believe in preserving the authentic taste of traditional Indian sweets while 
                  embracing modern techniques to ensure consistency and quality. Our sweets are made with the same 
                  love and care that has been passed down through generations.
                </p>
                <p className="mt-4 text-gray-600">
                  We source our ingredients from trusted local farmers and suppliers, ensuring that every sweet we make 
                  is not only delicious but also made with the best possible components. Our commitment to quality 
                  extends from our kitchen to your table.
                </p>
                <div className="mt-8">
                  <a
                    href="#contact"
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-navy-600 hover:bg-navy-700"
                  >
                    Visit Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-gold-600 font-semibold tracking-wide uppercase">Why Choose Us</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              What Makes Us Special
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
              We take pride in offering more than just sweets - we create memorable experiences.
            </p>
          </div>

          <div className="mt-16">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <div key={index} className="pt-6">
                  <div className="flow-root bg-white rounded-lg px-6 pb-8">
                    <div className="-mt-6">
                      <div>
                        <span className="inline-flex items-center justify-center p-3 bg-navy-600 rounded-md shadow-lg">
                          {feature.icon}
                        </span>
                      </div>
                      <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">{feature.title}</h3>
                      <p className="mt-5 text-base text-gray-500">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-gold-600 font-semibold tracking-wide uppercase">Our Team</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Meet Our Master Chefs
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
              A team of passionate individuals dedicated to creating the finest sweets for you.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    src={member.image}
                    alt={member.name}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-gold-600">{member.role}</p>
                  <p className="mt-4 text-gray-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8">
            <div>
              <h2 className="text-3xl font-extrabold text-white">Visit Us</h2>
              <p className="mt-4 text-lg text-gray-300">
                We'd love to hear from you. Visit our store or get in touch with us.
              </p>
              <div className="mt-8">
                <div className="flex">
                  <FiMapPin className="h-6 w-6 text-gold-500" />
                  <p className="ml-3 text-base text-gray-300">
                    123 Sweet Street, Candyland, CL 12345
                  </p>
                </div>
                <div className="mt-4 flex">
                  <FiPhone className="h-6 w-6 text-gold-500" />
                  <p className="ml-3 text-base text-gray-300">
                    +1 (234) 567-890
                  </p>
                </div>
                <div className="mt-4 flex">
                  <FiMail className="h-6 w-6 text-gold-500" />
                  <p className="ml-3 text-base text-gray-300">
                    info@nilatastyhub.com
                  </p>
                </div>
              </div>
              <div className="mt-12">
                <h3 className="text-lg font-medium text-white">Opening Hours</h3>
                <div className="mt-4 space-y-2">
                  <p className="text-gray-300">Monday - Friday: 9:00 AM - 9:00 PM</p>
                  <p className="text-gray-300">Saturday: 10:00 AM - 10:00 PM</p>
                  <p className="text-gray-300">Sunday: 10:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
            <div className="mt-12 lg:mt-0">
              <div className="bg-white rounded-lg shadow-xl overflow-hidden">
                <div className="p-6">
                  <h3 className="text-lg font-medium text-gray-900">Send us a message</h3>
                  <form className="mt-6 space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-gold-500 focus:border-gold-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-gold-500 focus:border-gold-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-gold-500 focus:border-gold-500"
                        defaultValue={''}
                      />
                    </div>
                    <div>
                      <button
                        type="submit"
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-navy-900 hover:bg-navy-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy-500"
                      >
                        Send Message
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
