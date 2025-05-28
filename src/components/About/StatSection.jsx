import React from 'react';
import CountUp from 'react-countup';

const StatsSection = () => {
  const stats = [
    { number: 870, label: 'Expert Employees' },
    { number: 20000, label: 'Hours Work', suffix: '+' },
    { number: 298, label: 'Work  done' },
    { number: 723, label: 'Active Employees' },
  ];

  return (
    <div className="flex justify-around bg-blue-600 text-white p-8">
      
      {stats.map((stat, index) => (
        <div key={index} className="text-center">
          <CountUp 
            start={0} 
            end={stat.number} 
            duration={3} 
            separator="," 
            suffix={stat.suffix || ''}
          />
          <p>{stat.label}</p>
        </div>
      ))}
    </div>
  );
};

export default StatsSection;
