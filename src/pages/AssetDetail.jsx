import { useParams, Link } from 'react-router-dom';
import { HiArrowLeft } from 'react-icons/hi';
import Container from '../components/common/Container';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import PriceChart from '../components/crypto/PriceChart';
import { useCrypto } from '../context/CryptoContext';
import { formatPrice, formatCurrency } from '../data/cryptoData';

const AssetDetail = () => {
  const { id } = useParams();
  const { getCryptoById, loading } = useCrypto();
  const crypto = getCryptoById(id);

  if (loading) {
    return (
      <div className="min-h-screen pt-20">
        <Container>
          <div className="animate-pulse">
            <div className="h-8 w-32 bg-gray-200 rounded mb-8" />
            <div className="h-64 bg-gray-200 rounded-2xl mb-8" />
            <div className="h-48 bg-gray-200 rounded-2xl" />
          </div>
        </Container>
      </div>
    );
  }

  if (!crypto) {
    return (
      <div className="min-h-screen pt-20">
        <Container>
          <div className="text-center py-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Cryptocurrency not found
            </h2>
            <Link to="/explore">
              <Button>Back to Explore</Button>
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  const isPositive = crypto.change >= 0;

  return (
    <div className="min-h-screen pt-20 pb-16">
      <Container>
        {/* Back Button */}
        <Link 
          to="/explore" 
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <HiArrowLeft className="w-4 h-4 mr-2" />
          Back to Explore
        </Link>

        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center">
            <span className="text-2xl font-bold text-gray-700">
              {crypto.symbol.charAt(0)}
            </span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{crypto.name}</h1>
            <p className="text-gray-500">{crypto.symbol}</p>
          </div>
        </div>

        {/* Price Section */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <Card padding="lg">
              <div className="mb-6">
                <p className="text-sm text-gray-500 mb-1">{crypto.symbol} Price</p>
                <div className="flex items-end space-x-4">
                  <p className="text-4xl font-bold text-gray-900">
                    {formatPrice(crypto.price)}
                  </p>
                  <span className={`
                    px-3 py-1 rounded-lg text-lg font-medium
                    ${isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}
                  `}>
                    {isPositive ? '+' : ''}{crypto.change.toFixed(2)}%
                  </span>
                </div>
              </div>
              
              {/* Chart */}
              <PriceChart data={crypto.priceHistory} positive={isPositive} />
            </Card>
          </div>

          {/* Stats */}
          <div className="space-y-4">
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Market Stats
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-500">Market Cap</span>
                  <span className="font-semibold text-gray-900">
                    {formatCurrency(crypto.marketCap)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">24h Volume</span>
                  <span className="font-semibold text-gray-900">
                    {formatCurrency(crypto.volume24h)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Rank</span>
                  <span className="font-semibold text-gray-900">#{crypto.rank}</span>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Actions
              </h3>
              <div className="space-y-3">
                <Button className="w-full">
                  Buy {crypto.symbol}
                </Button>
                <Button variant="secondary" className="w-full">
                  Sell {crypto.symbol}
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Description */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            About {crypto.name}
          </h3>
          <p className="text-gray-600 leading-relaxed">
            {crypto.description}
          </p>
        </Card>
      </Container>
    </div>
  );
};

export default AssetDetail;
