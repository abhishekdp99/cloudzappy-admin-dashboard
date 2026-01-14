/** Imports Icons */
import ChevronDownIcon from '../../assets/icons/angle-small-down.svg?react';
import SearchIcon from '../../assets/icons/search.svg?react';
import BellIcon from '../../assets/icons/bell.svg?react';
import ProfilePic from '../../assets/profile.jpg';
import MenuIcon from '../../assets/icons/menu-burger.svg?react'; 

/** Main Export */
export default function TopNav({ toggleSidebar }) {
    return (
        <div className="h-16 bg-white border-b border-gray-dark/10 flex items-center justify-between px-4 md:px-8">
            
            <div className="flex items-center gap-3 flex-1 lg:flex-none">
                <button 
                    onClick={toggleSidebar}
                    className="lg:hidden hover:bg-bg rounded-lg transition-colors"
                >
                    <MenuIcon className="w-5 h-5 fill-gray" />
                </button>
                <div className="relative w-full md:w-85 hidden sm:block">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <SearchIcon className="w-4 h-4 fill-gray-dark" />
                    </span>
                    <input
                        type="text"
                        placeholder="Search projects..."
                        className="block w-full py-2 pl-10 pr-3 bg-bg border-none rounded-lg text-sm focus:ring-1 focus:ring-brand focus:outline-none transition-all"
                    />
                </div>
            </div>
            <div className="flex items-center gap-2 md:gap-4">
                <button className="relative p-2 text-gray-dark rounded-full transition-colors hover:bg-bg">
                    <BellIcon className="w-5 h-5" />
                    <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
                </button>

                <div className="h-6 w-[1px] bg-gray-dark/20 hidden xs:block"></div>

                <div className="flex items-center cursor-pointer group">
                    <div className="text-right mr-3 hidden md:block">
                        <p className="text-sm font-semibold text-black leading-none">John Doe</p>
                        <p className="text-xs text-gray-dark mt-0.5">Super Admin</p>
                    </div>
                    
                    <div className="w-9 h-9 md:w-11 md:h-11 rounded-full bg-transparent flex items-center justify-center overflow-hidden border border-gray-dark/10">
                        <img src={ProfilePic} alt="Admin_Profile" className="object-cover w-full h-full" />
                    </div>
                    <ChevronDownIcon className="w-4 h-4 text-gray-dark ml-1 group-hover:text-brand transition-colors" />
                </div>
            </div>
        </div>
    );
}