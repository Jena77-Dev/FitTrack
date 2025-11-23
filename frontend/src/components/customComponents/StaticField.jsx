import React from "react";

const StaticField = ({ label, value, icon }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-neutral-700 mb-1">
        {label}
      </label>
      <div className="flex items-center bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2">
        {icon && <span className="text-neutral-400">{icon}</span>}
        <span className="ml-2 text-neutral-800 font-medium">{value || "-"}</span>
      </div>
    </div>
  );
};

export default StaticField;
