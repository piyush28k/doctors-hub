import React from 'react';
import { FileText, Download, Calendar, Stethoscope } from 'lucide-react'; // For icons

// --- DUMMY DATA ---
// In a real application, you would fetch this data from your API for the logged-in user.
const medicalReports = [
  {
    id: 'rep001',
    title: 'Full Body Checkup Report',
    doctor: 'Dr. Anjali Sharma',
    date: '2025-08-15',
    fileUrl: '/path/to/report-001.pdf', // Link to the PDF file
  },
  {
    id: 'rep002',
    title: 'Blood Test Analysis',
    doctor: 'Dr. Vikram Singh',
    date: '2025-07-22',
    fileUrl: '/path/to/report-002.pdf',
  },
  {
    id: 'rep003',
    title: 'Cardiology Consultation Summary',
    doctor: 'Dr. Priya Mehta',
    date: '2025-05-10',
    fileUrl: '/path/to/report-003.pdf',
  },
  {
    id: 'rep004',
    title: 'X-Ray Scan Results',
    doctor: 'Dr. Sameer Gupta',
    date: '2025-02-01',
    fileUrl: '/path/to/report-004.pdf',
  },
];

const MedicalReportsPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        
        {/* --- Header --- */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Your Medical Reports</h1>
          <p className="mt-2 text-slate-600">
            Here is a list of all your past checkup reports. You can view or download them at any time.
          </p>
        </div>

        {/* --- Reports List --- */}
        <div className="space-y-4">
          {medicalReports.length > 0 ? (
            medicalReports.map((report) => (
              <div 
                key={report.id} 
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 sm:p-5 transition-all duration-300 hover:shadow-md"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  {/* Report Details */}
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                      <FileText size={24} />
                    </div>
                    <div>
                      <h2 className="font-bold text-lg text-slate-800">{report.title}</h2>
                      <div className="mt-1 flex flex-col sm:flex-row sm:items-center gap-x-4 gap-y-1 text-sm text-slate-500">
                        <div className="flex items-center gap-1.5">
                          <Stethoscope size={14} />
                          <span>{report.doctor}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar size={14} />
                          <span>
                            {new Date(report.date).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Download Button */}
                  <a
                    href={report.fileUrl}
                    download
                    className="w-full sm:w-auto flex-shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white font-semibold rounded-lg shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                  >
                    <Download size={16} />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            ))
          ) : (
            // --- Empty State ---
            <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
              <h3 className="text-xl font-semibold text-slate-700">No Reports Found</h3>
              <p className="mt-2 text-slate-500">
                Your past medical reports will appear here after your appointments.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default MedicalReportsPage;