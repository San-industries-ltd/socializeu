import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, Settings, Users, Calendar, DollarSign, TrendingUp, Building, Megaphone, Coffee, Briefcase } from 'lucide-react';

const categories = [
  { icon: Car, label: 'Car Parking', path: '/car-parking' },
  { icon: Settings, label: 'Services', path: '/services' },
  { icon: Users, label: 'Societial Updates', path: '/social-updates' },
  { icon: Calendar, label: 'Events', path: '/events' },
  { icon: DollarSign, label: 'Fund Raising', path: '/fundraising' },
  // { icon: TrendingUp, label: "What's happening", path: '/trending' },
  // { icon: Building, label: 'Maintenance', path: '/maintenance' },
  // { icon: Megaphone, label: 'Announcements', path: '/announcements' },
  // { icon: Coffee, label: 'Social', path: '/social' },
  // { icon: Briefcase, label: 'Business', path: '/business' },
];

const CategoryBar = () => {
  const navigate = useNavigate();

  return (
    <div className="category-bar">
      <div className="category-scroll">
        {categories.map((category, index) => {
          const Icon = category.icon;
          return (
            <button 
              key={index} 
              className="category-item"
              onClick={() => navigate(category.path)}
            >
              <div className="category-icon">
                <Icon className="w-6 h-6" />
              </div>
              <span className="category-label">
                {category.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryBar;
