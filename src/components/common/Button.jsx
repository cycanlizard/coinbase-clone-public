const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-[#0052FF] text-white hover:bg-[#0040CC] focus:ring-[#0052FF]',
    secondary: 'bg-transparent text-[#0A0A0A] border border-gray-200 hover:bg-gray-50 focus:ring-gray-300',
    outline: 'bg-transparent text-[#0052FF] border border-[#0052FF] hover:bg-[#0052FF]/5 focus:ring-[#0052FF]',
    ghost: 'bg-transparent text-gray-600 hover:bg-gray-100 focus:ring-gray-300',
    danger: 'bg-[#EA3943] text-white hover:bg-[#D32F2F] focus:ring-[#EA3943]'
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
