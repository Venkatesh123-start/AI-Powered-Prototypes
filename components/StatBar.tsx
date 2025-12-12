import React from 'react';

interface StatBarProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  colorClass: string;
}

const StatBar: React.FC<StatBarProps> = ({ label, value, icon, colorClass }) => {
  // Normalize value 1-20 to percentage
  const percentage = Math.min(100, (value / 20) * 100);

  return (
    <div className="flex items-center gap-3 mb-2">
      <div className="text-mythic-300 w-6 flex justify-center">
        {icon}
      </div>
      <div className="flex-1">
        <div className="flex justify-between text-xs uppercase tracking-wider text-mythic-300 mb-1 font-bold">
          <span>{label}</span>
          <span>{value}</span>
        </div>
        <div className="h-2 w-full bg-mythic-900 rounded-full overflow-hidden border border-mythic-700">
          <div 
            className={`h-full ${colorClass} transition-all duration-1000 ease-out`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default StatBar;