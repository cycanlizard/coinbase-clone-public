import { useCrypto } from '../../context/CryptoContext';
import CryptoRow from './CryptoRow';

const CryptoTable = () => {
  const { cryptocurrencies, loading } = useCrypto();

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="animate-pulse">
          <div className="h-12 bg-gray-100 border-b" />
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 border-b border-gray-50 flex items-center px-4">
              <div className="w-12 h-4 bg-gray-200 rounded" />
              <div className="w-32 h-8 bg-gray-200 rounded ml-4" />
              <div className="w-24 h-4 bg-gray-200 rounded ml-auto" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="hidden md:flex items-center py-4 px-4 bg-gray-50 border-b border-gray-100 text-sm font-medium text-gray-500">
        <span className="w-12">#</span>
        <div className="flex-1 min-w-0">Name</div>
        <span className="w-32 text-right">Price</span>
        <span className="w-32 text-right">Market Cap</span>
        <span className="w-24 text-right">24h %</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-gray-50">
        {cryptocurrencies.map((crypto) => (
          <CryptoRow key={crypto.id} crypto={crypto} />
        ))}
      </div>
    </div>
  );
};

export default CryptoTable;
