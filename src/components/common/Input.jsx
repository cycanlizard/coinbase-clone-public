const Input = ({ 
  label,
  error,
  className = '',
  ...props 
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {label}
        </label>
      )}
      <input
        className={`
          w-full px-4 py-3 rounded-lg border 
          ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-200 focus:ring-[#0052FF]'}
          focus:border-[#0052FF] focus:outline-none focus:ring-2 focus:ring-opacity-20
          transition-all duration-200
          placeholder:text-gray-400
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
};

export default Input;
