import React from "react";

const SelectField = ({ label, value, isEditing, onChange, options = [] }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-neutral-700 mb-1">
        {label}
      </label>
      {isEditing ? (
        <select
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-white border border-neutral-300 rounded-lg px-3 py-2 shadow-sm focus:ring-2 focus:ring-primary text-neutral-900"
        >
          <option value="" disabled>
            Select {label}
          </option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      ) : (
        <div className="bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-neutral-800 font-medium">
          {value || "-"}
        </div>
      )}
    </div>
  );
};

export default SelectField;
