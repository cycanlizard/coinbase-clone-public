import Container from '../components/common/Container';
import SectionTitle from '../components/common/SectionTitle';
import CryptoTable from '../components/crypto/CryptoTable';

const Explore = () => {
  return (
    <div className="min-h-screen pt-20">
      <Container>
        <div className="py-8">
          <SectionTitle 
            title="Explore Cryptocurrencies" 
            subtitle="Browse the top cryptocurrencies by market capitalization"
            className="mb-8"
          />
          
          <CryptoTable />
        </div>
      </Container>
    </div>
  );
};

export default Explore;
