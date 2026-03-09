import { Link } from 'react-router-dom';
import { formatPrice, formatCurrency } from '../../data/cryptoData';

const CryptoRow = ({ crypto, onClick }) => {
  const isPositive = crypto.change >= 0;

  const handleClick = () => {
    if (onClick) {
      onClick(crypto);
    }
  };

  return (
    <Link 
      to={`/asset/${crypto.id}`}
      onClick={handleClick}
      className="flex items-center py-4 px-4 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-b-0"
    >
      <span className="w-12 text-gray-500 font-medium">#{crypto.rank}</span>
      
      <div className="flex items-center space-x-3 flex-1 min-w-0">
        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-semibold text-gray-600">
            {crypto.symbol.charAt(0)}
          </span>
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-gray-900 truncate">{crypto.name}</p>
          <p className="text-sm text-gray-500">{crypto.symbol}</p>
        </div>
      </div>

      <div className="w-32 text-right">
        <p className="font-semibold text-gray-900">{formatPrice(crypto.price)}</p>
      </div>

      <div className="w-32 text-right">
        <p className="text-gray-900">{formatCurrency(crypto.marketCap)}</p>
      </div>

      <div className="w-24 text-right">
        <span className={`
          inline-flex px-2 py-1 rounded-lg text-sm font-medium
          ${isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}
        `}>
          {isPositive ? '+' : ''}{crypto.change.toFixed(2)}%
        </span>
      </div>
    </Link>
  );
};

export default CryptoRow;
