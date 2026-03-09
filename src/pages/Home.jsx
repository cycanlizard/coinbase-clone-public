import { Link } from 'react-router-dom';
import { HiArrowRight, HiShieldCheck, HiLightningBolt, HiGlobe } from 'react-icons/hi';
import Container from '../components/common/Container';
import SectionTitle from '../components/common/SectionTitle';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import CryptoCard from '../components/crypto/CryptoCard';
import { useCrypto } from '../context/CryptoContext';

const Home = () => {
  const { getTopCryptos, loading } = useCrypto();
  const topCryptos = getTopCryptos(5);

  const features = [
    {
      icon: HiShieldCheck,
      title: 'Secure',
      description: 'Industry-leading security with cold storage and insurance protection.'
    },
    {
      icon: HiLightningBolt,
      title: 'Fast Trading',
      description: 'Instant transactions with low fees and real-time pricing.'
    },
    {
      icon: HiGlobe,
      title: 'Trusted Platform',
      description: 'Join millions of users worldwide on the most trusted exchange.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-blue-50 to-white">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              The trusted platform
              <br />
              <span className="text-[#0052FF]">to buy & sell crypto</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join the world's largest cryptocurrency exchange. Buy, sell, and trade Bitcoin, Ethereum, and more with confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/explore">
                <Button size="lg" className="w-full sm:w-auto">
                  Get Started
                  <HiArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/learn">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>

          {/* Crypto Stats */}
          <div className="mt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="p-4">
                <p className="text-3xl font-bold text-gray-900">$100B+</p>
                <p className="text-sm text-gray-500">Quarterly Trading Volume</p>
              </div>
              <div className="p-4">
                <p className="text-3xl font-bold text-gray-900">140+</p>
                <p className="text-sm text-gray-500">Countries Supported</p>
              </div>
              <div className="p-4">
                <p className="text-3xl font-bold text-gray-900">$450B+</p>
                <p className="text-sm text-gray-500">Assets Secured</p>
              </div>
              <div className="p-4">
                <p className="text-3xl font-bold text-gray-900">99.9%</p>
                <p className="text-sm text-gray-500">Uptime</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Crypto Market Preview */}
      <section className="py-16 bg-white">
        <Container>
          <div className="flex items-center justify-between mb-8">
            <SectionTitle 
              title="Today's Crypto Rates" 
              subtitle="Track the top cryptocurrencies by market cap"
            />
            <Link to="/explore" className="text-[#0052FF] font-medium hover:underline">
              View All →
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {loading ? (
              [...Array(5)].map((_, i) => (
                <div key={i} className="animate-pulse bg-gray-100 h-32 rounded-2xl" />
              ))
            ) : (
              topCryptos.map((crypto) => (
                <CryptoCard key={crypto.id} crypto={crypto} />
              ))
            )}
          </div>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <Container>
          <SectionTitle 
            title="Why Choose Coinbase" 
            subtitle="Built for security, designed for simplicity"
            align="center"
            className="mb-12"
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} hover className="text-center">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-7 h-7 text-[#0052FF]" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-500">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Learn CTA Section */}
      <section className="py-16 bg-white">
        <Container>
          <div className="bg-[#0052FF] rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Start your crypto journey
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              Learn the basics of cryptocurrency with our comprehensive guides and tutorials.
            </p>
            <Link to="/learn">
              <Button 
                variant="secondary" 
                size="lg"
                className="bg-white text-[#0052FF] hover:bg-gray-100"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Home;
