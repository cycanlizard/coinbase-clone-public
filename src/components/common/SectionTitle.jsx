const SectionTitle = ({ 
  title, 
  subtitle,
  className = '',
  align = 'left' 
}) => {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };

  return (
    <div className={`${alignClasses[align]} ${className}`}>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-gray-500">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
