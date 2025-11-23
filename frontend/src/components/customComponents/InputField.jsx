import React from "react";

const InputField = ({
  label,
  value,
  isEditing,
  onChange,
  type = "text",
  icon,
  suffix
}) => {
  return (
    <div>
      <label className="block text-sm font-medium text-neutral-700 mb-1">
        {label}
      </label>
      <div className="flex items-center bg-white border border-neutral-300 rounded-lg px-3 py-2 shadow-sm focus-within:ring-2 focus-within:ring-primary overflow-hidden">
        {icon && <span className="text-neutral-400">{icon}</span>}
        {isEditing ? (
          <input
            type={type}
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            className="flex-1 outline-none bg-transparent text-neutral-900 placeholder-neutral-400 ml-2"
          />
        ) : (
          <span className=" ml-2 text-neutral-800 font-medium truncate">{value || "-"}</span>
        )}
        {suffix && (
          <span className="ml-2 text-sm text-neutral-500 flex-shrink-0">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
};

export default InputField;
