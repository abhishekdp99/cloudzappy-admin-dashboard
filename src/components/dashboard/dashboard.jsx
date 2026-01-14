/** Import Icons */
import ClientIcon from '../../assets/icons/clients.svg?react';
import ProjectsIcon from '../../assets/icons/projects.svg?react';
import MoneyIcon from '../../assets/icons/money.svg?react';
import ActivityIcon from '../../assets/icons/activity.svg?react';

/** Components */
import { StatCard } from './stat-cards';
import ProjectOverview from './project-overview';
import RevenueChart from './revenue-chart';

/** Main Export */
export default function Dashboard() {

    const stats = [
        {
            title: "Total Clients",
            value: "1,284",
            icon: <ClientIcon />,
            trendValue: "12.5",
            isPositive: true,
        },
        {
            title: "Active Projects",
            value: "43",
            icon: <ProjectsIcon />,
            trendValue: "4.2",
            isPositive: true,
        },
        {
            title: "Total Revenue",
            value: "$84,200",
            icon: <MoneyIcon />,
            trendValue: "1.8",
            isPositive: false,
        },
        {
            title: "Active Tasks",
            value: "156",
            icon: <ActivityIcon />,
            trendValue: "8.4",
            isPositive: true,
        },
    ];

    return (
        <div className="">
            <p className="text-2xl font-bold text-black mb-4">Dashboard Overview</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <StatCard key={index} {...stat} />
                ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
                <ProjectOverview />
                <RevenueChart />
            </div>
        </div>
    );
}