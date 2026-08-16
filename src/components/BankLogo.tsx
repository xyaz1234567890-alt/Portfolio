import React from 'react';

export const BankLogo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      {/* Official Central Bank of India Vector Logo */}
      <img
        src="/cbi_logo.svg"
        alt="Central Bank of India"
        className="h-10 sm:h-12 md:h-[54px] w-auto max-w-full object-contain"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

