/** Imports Icons */
import ViewIcon from '../../assets/icons/eye.svg?react';

/** Main Export */
export default function ProjectOverview() {

  return (
    <div className="bg-white rounded-2xl shadow-minimal border border-gray-dark/5 p-3 md:p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <p className="text-xl font-bold text-black">Project Summary</p>
        <button className="text-xs font-semibold text-gray flex items-center cursor-pointer bg-gray-light rounded-lg px-3 py-2 hover:bg-gray-dark/5 transition-colors">
          <ViewIcon className="w-4 h-4 fill-gray inline-block mr-1" /> View All
        </button>
      </div>
      <div className="flex text-gray-dark text-xs font-semibold uppercase tracking-wider px-3 mb-4">
        <span className="flex-1">Project name</span>
        <span className="w-32 hidden md:block">Due date</span>
        <span className="w-28 text-right">Status</span>
      </div>
      <div className="space-y-1 overflow-y-auto flex-1">
        {ProjectData.map((project, index) => (
          <div
            key={index}
            className="flex items-center px-3 py-4 rounded-xl hover:bg-gray-light transition-colors cursor-pointer group"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-black group-hover:text-brand transition-colors truncate pr-4">
                {project.name}
              </p>
            </div>
            <div className="w-32 hidden md:block">
              <p className="text-sm text-gray-dark">
                {project.date}
              </p>
            </div>
            <div className="w-28 text-right">
              <span className={`inline-block px-3 py-1 rounded-full text-[10px] md:text-xs font-bold whitespace-nowrap ${project.color}`}>
                {project.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const ProjectData = [
  { name: "CloudZappy Web App", date: "Oct 12, 2025", status: "In Progress", color: "text-brand bg-brand-light" },
  { name: "Mobile API Integration", date: "Nov 05, 2025", status: "Completed", color: "text-green-600 bg-green-50" },
  { name: "UI/UX Redesign", date: "Oct 28, 2025", status: "Pending", color: "text-orange-600 bg-orange-50" },
  { name: "Dashboard Development", date: "Dec 15, 2025", status: "In Progress", color: "text-brand bg-brand-light" },
];