'use client';

import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";

type ReportData = {
    student: string;
    attendance: string;
    attendanceVal: number;
    avgStress: string;
    sessions: number;
};

export default function ExportButton({ data }: { data: ReportData[] }) {
    const handleExport = () => {
        // Define CSV headers
        const headers = ['Student Name', 'Attendance', 'Avg. Stress Level', 'Total Sessions'];

        // Convert data to CSV rows
        const rows = data.map(row => [
            `"${row.student}"`, // Quote strings to handle commas
            `"${row.attendance}"`,
            `"${row.avgStress}"`,
            row.sessions
        ]);

        // Combine headers and rows
        const csvContent = [
            headers.join(','),
            ...rows.map(r => r.join(','))
        ].join('\n');

        // Create Blob and download link
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `Student_Reports_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <button
            onClick={handleExport}
            disabled={data.length === 0}
            className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
            <ArrowDownTrayIcon className="w-4 h-4" />
            Export to Excel
        </button>
    );
}
