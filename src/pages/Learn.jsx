import { HiBookOpen, HiClock, HiCurrencyDollar, HiShieldCheck, HiGlobe, HiCube, HiCollection, HiPhotograph } from 'react-icons/hi';
import Container from '../components/common/Container';
import SectionTitle from '../components/common/SectionTitle';
import Card from '../components/common/Card';
import { learningArticles } from '../data/learningArticles';

const iconMap = {
  currency: HiCurrencyDollar,
  chain: HiGlobe,
  buy: HiBookOpen,
  shield: HiShieldCheck,
  bitcoin: HiCurrencyDollar,
  ethereum: HiGlobe,
  defi: HiCube,
  nft: HiPhotograph
};

const Learn = () => {
  return (
    <div className="min-h-screen pt-20 pb-16">
      <Container>
        <div className="py-8">
          <SectionTitle 
            title="Learn About Crypto" 
            subtitle="Explore our comprehensive guides to understand cryptocurrency"
            className="mb-8"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {learningArticles.map((article) => {
              const Icon = iconMap[article.icon] || HiBookOpen;
              
              return (
                <Card key={article.id} hover padding="lg">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#0052FF]" />
                    </div>
                    <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">
                      {article.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-500 mb-4">
                    {article.description}
                  </p>
                  
                  <div className="flex items-center text-sm text-gray-400">
                    <HiClock className="w-4 h-4 mr-1" />
                    {article.readTime}
                  </div>
                </Card>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="mt-16 bg-blue-50 rounded-3xl p-8 md:p-12">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Ready to start trading?
              </h2>
              <p className="text-gray-600 mb-6">
                Now that you've learned the basics, start your crypto journey with confidence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/explore" 
                  className="inline-flex items-center justify-center px-6 py-3 bg-[#0052FF] text-white font-semibold rounded-lg hover:bg-[#0040CC] transition-colors"
                >
                  Explore Cryptocurrencies
                </a>
                <a 
                  href="/signup" 
                  className="inline-flex items-center justify-center px-6 py-3 bg-white text-gray-900 font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  Create Account
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Learn;
