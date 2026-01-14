/** Imports Icons */
import ArrowUpIcon from '../../assets/icons/arrow-up-right.svg?react';
import ArrowDownIcon from '../../assets/icons/arrow-up-right.svg?react';

/** Main Export */
export function StatCard({ title, value, icon, trendValue, isPositive }) {

    return (
        <div className="bg-white p-5 rounded-xl border border-gray-dark/10 flex flex-col gap-4 shadow-minimal">
            <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-transparent flex items-center justify-center border border-gray-dark/10 rounded-lg">
                    <span className="w-4.25 h-4.25">
                        {icon}
                    </span>
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg ${isPositive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                    }`}>
                    {isPositive ? <ArrowUpIcon className="w-2 h-2 fill-green-600" /> : <ArrowDownIcon className="w-2 h-2 fill-red-600 rotate-90" />} {trendValue}%
                </div>
            </div>
            <div>
                <p className="text-gray-dark text-sm font-medium">{title}</p>
                <h3 className="text-2xl font-bold text-black mt-1">{value}</h3>
            </div>
        </div>
    );
}