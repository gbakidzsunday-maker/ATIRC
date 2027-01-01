import React from 'react';
import { Search, X } from 'lucide-react';
import { adminInputClass, adminSelectClass } from './FormField';

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterDropdownConfig {
  key: string;
  label: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
}

interface FilterBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  searchPlaceholder?: string;
  filters?: FilterDropdownConfig[];
  onClear?: () => void;
  extra?: React.ReactNode;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  search,
  onSearchChange,
  searchPlaceholder = 'Search…',
  filters = [],
  onClear,
  extra,
}) => {
  const hasActiveFilters =
    Boolean(search.trim()) || filters.some((f) => f.value && f.value !== 'all');

  return (
    <div className="mb-4 rounded-[12px] border border-[#eaecf0] bg-white p-3.5 sm:p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98a2b3]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className={`${adminInputClass} pl-10 h-[42px]`}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-center gap-2.5">
          {filters.map((filter) => (
            <select
              key={filter.key}
              aria-label={filter.label}
              value={filter.value}
              onChange={(e) => filter.onChange(e.target.value)}
              className={`${adminSelectClass} h-[42px] lg:w-auto min-w-[148px]`}
            >
              {filter.options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          ))}

          {hasActiveFilters && onClear && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex h-[42px] items-center justify-center gap-1.5 rounded-[8px] px-3 font-sans text-[13.5px] font-medium text-[#cf1c25] hover:bg-[#fee9ea] cursor-pointer whitespace-nowrap"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>

        {extra && <div className="flex items-center gap-2 lg:ml-auto">{extra}</div>}
      </div>
    </div>
  );
};
