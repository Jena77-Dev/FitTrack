import React from "react";

const EditableChips = ({
  label,
  selected = [],
  options = [],
  isEditing,
  onChange,
  activeColor = "bg-primary/10 text-primary border border-primary/20"
}) => {

  const toggleChip = (optionId) => {
    if (selected.includes(optionId)) {
      onChange(selected.filter((id) => id !== optionId));
    } else {
      onChange([...selected, optionId]);
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-neutral-700 mb-2">
        {label}
      </label>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = selected.includes(option.id);
          return (
            <button
              key={option.id}
              type="button"
              disabled={!isEditing}
              onClick={() => toggleChip(option.id)}
              className={`px-3 py-1 text-sm rounded-full transition-colors duration-200 
                ${isActive ? activeColor : "bg-neutral-100 text-neutral-600 border border-neutral-200"} 
                ${isEditing ? "cursor-pointer hover:shadow-sm" : "cursor-not-allowed opacity-70"}`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default EditableChips;
