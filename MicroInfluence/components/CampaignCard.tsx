'use client';

interface CampaignCardProps {
  title: string;
  status: 'draft' | 'active' | 'completed' | 'cancelled';
  budget: number;
  spent: number;
  applications: number;
  hired: number;
  platform: string;
  startDate: string;
  endDate: string;
}

export default function CampaignCard({
  title,
  status,
  budget,
  spent,
  applications,
  hired,
  platform,
  startDate,
  endDate
}: CampaignCardProps) {
  const statusColors = {
    draft: 'bg-gray-100 text-gray-800',
    active: 'bg-green-100 text-green-800',
    completed: 'bg-blue-100 text-blue-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  const statusText = {
    draft: 'Draft',
    active: 'Active',
    completed: 'Completed',
    cancelled: 'Cancelled',
  };

  const progress = budget > 0 ? Math.round((spent / budget) * 100) : 0;

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-medium text-gray-900">{title}</h3>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[status]}`}>
            {statusText[status]}
          </span>
        </div>
        
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500">Budget</p>
            <p className="text-lg font-semibold text-gray-900">${budget.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Spent</p>
            <p className="text-lg font-semibold text-gray-900">${spent.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Applications</p>
            <p className="text-lg font-semibold text-gray-900">{applications}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Hired</p>
            <p className="text-lg font-semibold text-gray-900">{hired}</p>
          </div>
        </div>
        
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-500">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-indigo-600 h-2 rounded-full" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        
        <div className="mt-4 flex justify-between text-sm text-gray-500">
          <span>{platform}</span>
          <span>{startDate} - {endDate}</span>
        </div>
      </div>
    </div>
  );
}