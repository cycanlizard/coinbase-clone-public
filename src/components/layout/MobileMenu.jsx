import { Link } from 'react-router-dom';
import { HiX } from 'react-icons/hi';

const MobileMenu = ({ isOpen, onClose, links }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Menu Panel */}
      <div className="absolute top-0 right-0 w-72 h-full bg-white shadow-xl animate-slide-in">
        <div className="flex items-center justify-between p-4 border-b">
          <span className="text-lg font-semibold">Menu</span>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <HiX className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-2">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={onClose}
              className="block px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg font-medium"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-white">
          <div className="space-y-3">
            <Link
              to="/signin"
              onClick={onClose}
              className="block w-full px-4 py-3 text-center text-gray-700 font-semibold border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              Sign in
            </Link>
            <Link
              to="/signup"
              onClick={onClose}
              className="block w-full px-4 py-3 text-center text-white font-semibold bg-[#0052FF] rounded-lg hover:bg-[#0040CC]"
            >
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
