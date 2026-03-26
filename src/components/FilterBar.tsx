import { ChevronDown } from 'lucide-react';
import { SortOption, PriceRangeOption } from '../types';

interface FilterBarProps {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  sortOption: SortOption;
  onSortChange: (sort: SortOption) => void;
  priceRange: PriceRangeOption;
  onPriceRangeChange: (price: PriceRangeOption) => void;
  categories: readonly string[];
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest' },
];

export default function FilterBar({
  activeCategory,
  onCategoryChange,
  sortOption,
  onSortChange,
  priceRange,
  onPriceRangeChange,
  categories,
}: FilterBarProps) {
  return (
    <div className="bg-white border-b border-gray-100 sticky top-[105px] z-30">
      <div className="max-w-7xl mx-auto px-4 py-3">
        {/* Category dropdown */}
        <div className="flex items-center gap-2 pb-2 mb-3 border-b border-gray-50">
          <span className="text-sm font-medium text-gray-700">Category:</span>
          <div className="relative">
            <select
              value={activeCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="appearance-none flex items-center gap-1.5 pl-3 pr-8 py-1.5 text-sm text-gray-700 font-medium border border-gray-200 rounded-lg hover:border-primary hover:text-primary transition-colors bg-white cursor-pointer focus:outline-none focus:border-primary"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Filter dropdowns row */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
          <div className="relative">
            <select 
              value={priceRange}
              onChange={(e) => onPriceRangeChange(e.target.value as PriceRangeOption)}
              className="appearance-none flex-shrink-0 flex items-center gap-1.5 pl-3 pr-8 py-1.5 text-xs text-gray-600 border border-gray-200 rounded-lg hover:border-primary hover:text-primary transition-colors bg-white cursor-pointer focus:outline-none focus:border-primary"
            >
              <option value="">Any Price</option>
              <option value="under-50k">Under ₦50,000</option>
              <option value="50k-100k">₦50,000 - ₦100,000</option>
              <option value="100k-500k">₦100,000 - ₦500,000</option>
              <option value="over-500k">Over ₦500,000</option>
            </select>
            <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          <div className="flex-shrink-0 ml-auto flex items-center gap-2">

            {/* Sort by */}
            <div className="relative">
              <select
                value={sortOption}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="appearance-none flex items-center gap-1.5 pl-3 pr-8 py-1.5 text-xs text-gray-600 border border-gray-200 rounded-lg hover:border-primary hover:text-primary transition-colors bg-white cursor-pointer focus:outline-none focus:border-primary"
              >
                <option value="" disabled>Sort By</option>
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
