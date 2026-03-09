import { Link } from 'react-router-dom';
import { formatPrice } from '../../data/cryptoData';

const CryptoCard = ({ crypto }) => {
  const isPositive = crypto.change >= 0;

  return (
    <Link to={`/asset/${crypto.id}`}>
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm card-hover">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
              <span className="text-lg font-semibold text-gray-700">
                {crypto.symbol.charAt(0)}
              </span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{crypto.name}</h3>
              <span className="text-sm text-gray-500">{crypto.symbol}</span>
            </div>
          </div>
          <span className="text-sm text-gray-500">#{crypto.rank}</span>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-2xl font-bold text-gray-900">
              {formatPrice(crypto.price)}
            </p>
          </div>
          <div className={`
            px-2 py-1 rounded-lg text-sm font-medium
            ${isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}
          `}>
            {isPositive ? '+' : ''}{crypto.change.toFixed(2)}%
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CryptoCard;
