import { prisma } from '@/lib/prisma';
import { 
  UserGroupIcon, 
  ShieldCheckIcon, 
  EnvelopeIcon,
  PhoneIcon,
  TrashIcon,
  PencilSquareIcon,
  IdentificationIcon,
  ClockIcon
} from "@heroicons/react/24/outline";
import { deleteStaff } from '@/app/action/staff';
import Link from 'next/link';

async function getStaffData() {
  try {
    const total = await prisma.staff.count();
    const admins = await prisma.staff.count({ where: { RoleID: 1 } });
    const mentors = await prisma.staff.count({ where: { RoleID: 2 } });

    const rowsRaw = await prisma.staff.findMany({
      include: { role: true },
      orderBy: { StaffName: 'asc' }
    });

    const list = rowsRaw.map(s => ({
      StaffID: s.StaffID,
      StaffName: s.StaffName,
      EmailAddress: s.EmailAddress,
      MobileNo: s.MobileNo,
      RoleName: s.role?.RoleName || 'N/A',
      Description: s.Description,
      Created: s.Created
    }));

    return {
      list,
      stats: { total, admins, mentors }
    };
  } catch (error) {
    console.error("Database error:", error);
    return null;
  }
}

export default async function StaffPage() {
  const data = await getStaffData();

  if (!data) return (
    <div className="p-10 bg-rose-50 border border-rose-100 rounded-3xl text-rose-800">
        <h2 className="text-xl font-black mb-2 tracking-tight uppercase">Database Error</h2>
        <p className="font-medium text-sm">Failed to retrieve staff records. Please verify your prisma connection.</p>
    </div>
  );

  const summaryCards = [
    { label: 'Total Staff', value: data.stats.total, icon: UserGroupIcon, color: 'from-blue-500 to-indigo-600', shadow: 'shadow-blue-100' },
    { label: 'Administrators', value: data.stats.admins, icon: ShieldCheckIcon, color: 'from-amber-400 to-orange-500', shadow: 'shadow-amber-100' },
    { label: 'Active Mentors', value: data.stats.mentors, icon: UserGroupIcon, color: 'from-emerald-400 to-teal-600', shadow: 'shadow-emerald-100' },
  ];

  return (
    <div className="space-y-10 p-2">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Staff Directory</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">Manage institutional faculty and administrative access. Control roles and permissions.</p>
        </div>
        <Link 
          href="/Admin/Staff/new"
          className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all flex items-center gap-2"
        >
          Add Staff Member
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {summaryCards.map((card, i) => (
          <div key={i} className={`bg-white p-6 rounded-[2rem] shadow-xl ${card.shadow} border border-slate-50 relative overflow-hidden group`}>
            <div className="relative z-10 flex items-center gap-5">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-lg`}>
                <card.icon className="h-7 w-7 text-white" />
              </div>
              <div>
                <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{card.label}</p>
                <h3 className="text-3xl font-black text-slate-900">{card.value}</h3>
              </div>
            </div>
            {/* Decorative background shape */}
            <div className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-gradient-to-br ${card.color} opacity-5 group-hover:scale-125 transition-transform`} />
          </div>
        ))}
      </div>

      {/* Profile Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {data.list.map((staff) => (
          <div key={staff.StaffID} className="bg-white border border-slate-200 rounded-[2.5rem] p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col group overflow-hidden relative">
            
            {/* Background Accent */}
            <div className={`absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full opacity-5 group-hover:opacity-10 transition-opacity ${
                staff.RoleName === 'Admin' ? 'bg-amber-500' : 'bg-indigo-500'
            }`}></div>

            <div className="flex items-start gap-4 mb-6 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center font-black text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors duration-300 border border-slate-100 shadow-inner shrink-0 uppercase text-xl">
                {staff.StaffName.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-black text-slate-900 tracking-tight truncate">{staff.StaffName}</h3>
                <div className="flex items-center gap-1.5 mt-1">
                   <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black tracking-tighter uppercase border ${
                      staff.RoleName === 'Admin' 
                        ? 'bg-amber-50 text-amber-600 border-amber-100' 
                        : 'bg-indigo-50 text-indigo-600 border-indigo-100'
                   }`}>
                     {staff.RoleName}
                   </span>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8 flex-1 relative z-10">
               <div className="flex items-center gap-3 text-slate-500 bg-slate-50/50 p-3 rounded-2xl border border-slate-50">
                  <EnvelopeIcon className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="text-xs font-bold truncate">{staff.EmailAddress}</span>
               </div>
               <div className="flex items-center gap-3 text-slate-500 bg-slate-50/50 p-3 rounded-2xl border border-slate-50">
                  <PhoneIcon className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="text-xs font-bold">{staff.MobileNo || 'No Mobile Registered'}</span>
               </div>
               
               <div className="flex items-center justify-between px-1">
                 <div className="flex items-center gap-1.5 text-slate-300">
                    <ClockIcon className="w-3.5 h-3.5" />
                    <span className="text-[10px] font-bold uppercase tracking-tight">Joined</span>
                 </div>
                 <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight bg-slate-100 px-2.5 py-1 rounded-lg">
                    {staff.Created ? new Date(staff.Created).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}
                 </span>
               </div>
            </div>

            <div className="pt-5 border-t border-slate-50 flex items-center gap-3 relative z-10">
              <Link 
                href={`/Admin/Staff/${staff.StaffID}/details`}
                className="flex-1 py-2.5 bg-slate-50 text-slate-600 rounded-xl text-center text-xs font-bold hover:bg-slate-100 transition-colors"
              >
                Profile
              </Link>
              <Link 
                href={`/Admin/Staff/${staff.StaffID}`}
                className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
              >
                <PencilSquareIcon className="w-5 h-5" />
              </Link>
              <form action={async () => {
                "use server";
                await deleteStaff(staff.StaffID);
              }} className="m-0">
                <button 
                  type="submit"
                  className="p-2.5 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all shadow-sm"
                >
                  <TrashIcon className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
      
      {/* Empty State */}
      {data.list.length === 0 && (
        <div className="py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
            <UserGroupIcon className="w-16 h-16 text-slate-200 mx-auto mb-4" />
            <p className="text-slate-500 font-bold">No staff members found.</p>
            <p className="text-slate-400 text-sm mt-1">Start by adding your first administrative or faculty member.</p>
        </div>
      )}
    </div>
  );
}