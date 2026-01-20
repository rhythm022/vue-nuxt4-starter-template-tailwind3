import React from 'react';

interface TimelineItem {
  id: number;
  title: string;
  description: string;
  icon?: string;
  color?: string;
}

interface TimelineProps {
  items: TimelineItem[];
  currentStep?: number;
}

export const Timeline: React.FC<TimelineProps> = ({ items, currentStep = 0 }) => {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-400 to-cyan-400 transform -translate-x-1/2"></div>
      
      <div className="space-y-8">
        {items.map((item, index) => {
          const isActive = index <= currentStep;
          const isCompleted = index < currentStep;
          
          return (
            <div key={item.id} className="relative flex items-start">
              {/* Timeline dot */}
              <div className={`relative z-10 flex items-center justify-center w-16 h-16 rounded-full border-4 transition-all duration-300 ${
                isCompleted 
                  ? 'bg-gradient-to-r from-teal-500 to-cyan-500 border-teal-500 text-white' 
                  : isActive 
                    ? 'bg-gradient-to-r from-teal-400 to-cyan-400 border-teal-400 text-white' 
                    : 'bg-white border-gray-300 text-gray-400'
              }`}>
                {item.icon ? (
                  <i className={`${item.icon} text-lg`}></i>
                ) : (
                  <span className="text-lg font-bold">{index + 1}</span>
                )}
              </div>
              
              {/* Content */}
              <div className="ml-6 flex-1">
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
