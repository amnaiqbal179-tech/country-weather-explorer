// components/IndicatorCard.tsx
import React from 'react';

interface IndicatorCardProps {
  title: string;
  value: string | number;
}

const IndicatorCard: React.FC<IndicatorCardProps> = ({ title, value }) => {
  return (
    <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
        {title}
      </h3>
      <p className="text-2xl font-bold text-gray-900 truncate">
        {value}
      </p>
    </div>
  );
};

export default IndicatorCard;