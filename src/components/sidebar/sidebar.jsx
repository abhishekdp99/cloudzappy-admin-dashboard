/** React Import */
import { useState } from 'react';

/** Import Icons */
import companyLogo from '../../assets/cz-logo.png';
import DashboardIcon from '../../assets/icons/dashboard.svg?react';
import ClientIcon from '../../assets/icons/clients.svg?react';
import ProjetsIcon from '../../assets/icons/projects.svg?react';
import CloudIcon from '../../assets/icons/cloud-code.svg?react';
import MarketingIcon from '../../assets/icons/marketing.svg?react';
import SupportIcon from '../../assets/icons/support.svg?react';
import TeamIcon from '../../assets/icons/team.svg?react';
import LogoutIcon from '../../assets/icons/logout.svg?react';

/** Updated to receive props from App.jsx */
export default function Sidebar({ isOpen, toggleSidebar }) {
  const [activeItem, setActiveItem] = useState("Dashboard");

  return (
    <>
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-bg h-screen px-4 flex flex-col justify-between 
          transition-transform duration-300 ease-in-out border-r border-gray-dark/10
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:relative lg:translate-x-0
        `}
      >
        <div className="flex-none">
          <div className="flex justify-between items-center h-16">
            <img
              src={companyLogo}
              alt="CloudZappy_Logo"
              className="w-38 h-auto"
            />
            <button
              onClick={toggleSidebar}
              className="lg:hidden text-gray hover:text-brand"
            >
              ✕
            </button>
          </div>
          <nav className="space-y-3 border-t border-gray-dark/10 pt-4">
            {MenuItems.map((item) => {
              const isActive = activeItem === item.name;
              return (
                <div
                  key={item.name}
                  onClick={() => {
                    setActiveItem(item.name);
                    if (window.innerWidth < 1024) toggleSidebar();
                  }}
                  className={`
                  flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition duration-200 ease-in-out
                  ${isActive
                      ? 'bg-gray-light text-brand shadow-sm'
                      : 'hover:bg-gray-light hover:text-brand hover:shadow-sm'}
                `}
                >
                  <span className="w-3.75 h-3.75 fill-brand flex-shrink-0">
                    {item.icon}
                  </span>
                  <span className="font-medium text-sm">
                    {item.name}
                  </span>
                </div>
              );
            })}
          </nav>
        </div>
        <div className="flex-none py-2 border-t border-gray-dark/10">
          <button className="flex w-full items-center gap-3 px-3 py-2 rounded-lg text-red-500 hover:bg-red-50 hover:shadow-sm transition duration-200 ease-in-out font-medium text-sm cursor-pointer">
            <LogoutIcon className="w-3.75 h-3.75 fill-red-500" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

const MenuItems = [
  { name: "Dashboard", icon: <DashboardIcon /> },
  { name: "Clients", icon: <ClientIcon /> },
  { name: "Projects", icon: <ProjetsIcon /> },
  { name: "Cloud", icon: <CloudIcon /> },
  { name: "Marketing", icon: <MarketingIcon /> },
  { name: "Team", icon: <TeamIcon /> },
  { name: "Support", icon: <SupportIcon /> },
];