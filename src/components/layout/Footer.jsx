import { Link } from 'react-router-dom';
import { HiChevronRight } from 'react-icons/hi';

const Footer = () => {
  const footerLinks = {
    'For Individuals': [
      { label: 'Buy & Sell', path: '/explore' },
      { label: 'Earn Crypto', path: '/learn' },
      { label: 'Learn', path: '/learn' },
    ],
    'For Business': [
      { label: 'Business Solutions', path: '#' },
      { label: 'API', path: '#' },
      { label: 'Partners', path: '#' },
    ],
    'Support': [
      { label: 'Help Center', path: '#' },
      { label: 'Contact Us', path: '#' },
      { label: 'System Status', path: '#' },
    ],
    'Company': [
      { label: 'About', path: '#' },
      { label: 'Careers', path: '#' },
      { label: 'Press', path: '#' },
    ],
  };

  return (
    <footer className="bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-[#0052FF] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Coinbase</span>
            </Link>
            <p className="text-gray-500 text-sm mb-4">
              The easiest way to buy, sell, and trade cryptocurrency.
            </p>
            <div className="flex space-x-4">
              {/* Social links would go here */}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-gray-900 mb-3">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link 
                      to={link.path} 
                      className="text-sm text-gray-500 hover:text-gray-900 flex items-center group"
                    >
                      <HiChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity mr-1" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Coinbase Clone. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="#" className="text-sm text-gray-500 hover:text-gray-900">
              Privacy Policy
            </Link>
            <Link to="#" className="text-sm text-gray-500 hover:text-gray-900">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
