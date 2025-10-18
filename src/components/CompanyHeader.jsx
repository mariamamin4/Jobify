import React from "react";
import { MapPin, Users, Calendar, Building2, Globe } from "lucide-react";

export default function CompanyHeader({
  logo,
  name,
  website,
  stats = [],
  jobsCount,
}) {
  return (
<header className="bg-gradient-to-b from-[#F8F8FD] to-white border-b py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row sm:items-center gap-10">
        
        {/* ===== Logo ===== */}
        <div className="flex-shrink-0">
          <img
            src={logo}
            alt={`${name} logo`}
            className="w-28 h-28 rounded-2xl object-cover border border-gray-200 bg-white p-3 shadow-md"
          />
        </div>

        {/* ===== Text Content ===== */}
        <div className="flex-1">
          {/* === Top Row: name + website + button === */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Company Name & Website */}
            <div>
              <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
                {name}
              </h1>
              {website && (
                <a
                  href={website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#635BFF] hover:underline text-sm mt-2 block"
                >
                  <div className="flex items-center gap-1">
                    <Globe size={14} />
                    {website.replace("https://", "").replace("http://", "")}
                  </div>
                </a>
              )}
            </div>

            {/* Jobs Button */}
            {jobsCount && (
              <button className="px-5 py-2 bg-[#F5F4FF] text-[#635BFF] font-medium rounded-lg border border-[#E2E0FF] hover:bg-[#EDEBFF] transition text-sm">
                {jobsCount} Open Jobs
              </button>
            )}
          </div>

          {/* === Stats Section === */}
          {stats.length > 0 && (
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-5">
              {stats.map((s) => {
                let Icon;
                switch (s.label.toLowerCase()) {
                  case "founded":
                    Icon = Calendar;
                    break;
                  case "employees":
                    Icon = Users;
                    break;
                  case "location":
                    Icon = MapPin;
                    break;
                  case "industry":
                    Icon = Building2;
                    break;
                  default:
                    Icon = Globe;
                }

                return (
                  <div
                    key={s.label}
                    className="flex items-center gap-3 bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow transition"
                  >
                    <div className="p-2 bg-gray-50 rounded-lg">
                      <Icon size={18} className="text-[#635BFF]" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs uppercase tracking-wide">
                        {s.label}
                      </p>
                      <p className="font-medium text-gray-800 text-sm">
                        {s.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
