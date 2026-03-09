import { createContext, useContext, useState, useEffect } from 'react';
import { cryptoData } from '../data/cryptoData';

const CryptoContext = createContext();

export const useCrypto = () => {
  const context = useContext(CryptoContext);
  if (!context) {
    throw new Error('useCrypto must be used within a CryptoProvider');
  }
  return context;
};

export const CryptoProvider = ({ children }) => {
  const [cryptocurrencies, setCryptocurrencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCrypto, setSelectedCrypto] = useState(null);

  useEffect(() => {
    // Simulate loading data
    const loadData = async () => {
      setLoading(true);
      // In a real app, this would be an API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setCryptocurrencies(cryptoData);
      setLoading(false);
    };
    
    loadData();
  }, []);

  const getCryptoById = (id) => {
    return cryptocurrencies.find(crypto => crypto.id === parseInt(id));
  };

  const getTopCryptos = (count = 5) => {
    return [...cryptocurrencies]
      .sort((a, b) => a.rank - b.rank)
      .slice(0, count);
  };

  const value = {
    cryptocurrencies,
    loading,
    selectedCrypto,
    setSelectedCrypto,
    getCryptoById,
    getTopCryptos
  };

  return (
    <CryptoContext.Provider value={value}>
      {children}
    </CryptoContext.Provider>
  );
};

export default CryptoContext;
