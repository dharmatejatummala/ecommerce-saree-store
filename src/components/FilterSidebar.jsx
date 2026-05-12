import { CATEGORY_LIST, PRICE_RANGES, COLORS, FABRIC_LIST } from '../data/products';

const FilterSidebar = ({ filters, onChange, onReset, resultCount }) => {
  const handleCategory = (cat) => {
    const updated = filters.categories.includes(cat)
      ? filters.categories.filter(c => c !== cat)
      : [...filters.categories, cat];
    onChange({ ...filters, categories: updated });
  };

  const handleColor = (color) => {
    const updated = filters.colors.includes(color)
      ? filters.colors.filter(c => c !== color)
      : [...filters.colors, color];
    onChange({ ...filters, colors: updated });
  };

  const handleFabric = (fabric) => {
    const updated = filters.fabrics.includes(fabric)
      ? filters.fabrics.filter(f => f !== fabric)
      : [...filters.fabrics, fabric];
    onChange({ ...filters, fabrics: updated });
  };

  const hasActiveFilters = filters.categories.length > 0 || filters.colors.length > 0 || filters.fabrics.length > 0 || filters.priceRange;

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-body text-xs tracking-widest uppercase text-maroon-700 dark:text-gold-300 font-medium">
          Filters
        </h2>
        {hasActiveFilters && (
          <button onClick={onReset} className="text-[10px] text-gray-400 hover:text-maroon-700 dark:hover:text-gold-300 font-body tracking-wide uppercase transition-colors">
            Clear All
          </button>
        )}
      </div>

      {/* Result count */}
      <p className="text-xs text-gray-400 font-body mb-6">{resultCount} products found</p>

      <div className="gold-divider mb-6" />

      {/* Category */}
      <div className="mb-6">
        <h3 className="font-body text-[10px] tracking-widest uppercase text-gray-500 dark:text-cream-400 font-medium mb-3">Category</h3>
        <div className="space-y-2">
          {CATEGORY_LIST.map(cat => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer group">
              <div
                onClick={() => handleCategory(cat)}
                className={`w-3.5 h-3.5 border flex items-center justify-center cursor-pointer transition-all
                  ${filters.categories.includes(cat)
                    ? 'bg-maroon-700 border-maroon-700'
                    : 'border-gray-300 dark:border-maroon-700 group-hover:border-maroon-700'
                  }`}
              >
                {filters.categories.includes(cat) && (
                  <svg className="w-2 h-2 text-cream-100" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span
                onClick={() => handleCategory(cat)}
                className={`text-sm font-body cursor-pointer transition-colors
                  ${filters.categories.includes(cat)
                    ? 'text-maroon-700 dark:text-gold-300 font-medium'
                    : 'text-gray-600 dark:text-cream-300 group-hover:text-maroon-700 dark:group-hover:text-gold-300'
                  }`}
              >
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="gold-divider mb-6" />

      {/* Price Range */}
      <div className="mb-6">
        <h3 className="font-body text-[10px] tracking-widest uppercase text-gray-500 dark:text-cream-400 font-medium mb-3">Price Range</h3>
        <div className="space-y-2">
          {PRICE_RANGES.map(range => (
            <label key={range.label} className="flex items-center gap-3 cursor-pointer group">
              <div
                onClick={() => onChange({ ...filters, priceRange: filters.priceRange?.label === range.label ? null : range })}
                className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center cursor-pointer transition-all
                  ${filters.priceRange?.label === range.label
                    ? 'border-maroon-700 bg-maroon-700'
                    : 'border-gray-300 dark:border-maroon-700 group-hover:border-maroon-700'
                  }`}
              >
                {filters.priceRange?.label === range.label && (
                  <div className="w-1.5 h-1.5 rounded-full bg-cream-100" />
                )}
              </div>
              <span
                onClick={() => onChange({ ...filters, priceRange: filters.priceRange?.label === range.label ? null : range })}
                className={`text-sm font-body cursor-pointer transition-colors
                  ${filters.priceRange?.label === range.label
                    ? 'text-maroon-700 dark:text-gold-300 font-medium'
                    : 'text-gray-600 dark:text-cream-300 group-hover:text-maroon-700 dark:group-hover:text-gold-300'
                  }`}
              >
                {range.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="gold-divider mb-6" />

      {/* Fabric */}
      <div className="mb-6">
        <h3 className="font-body text-[10px] tracking-widest uppercase text-gray-500 dark:text-cream-400 font-medium mb-3">Fabric</h3>
        <div className="space-y-2">
          {FABRIC_LIST.map(fabric => (
            <label key={fabric} className="flex items-center gap-3 cursor-pointer group">
              <div
                onClick={() => handleFabric(fabric)}
                className={`w-3.5 h-3.5 border flex items-center justify-center cursor-pointer transition-all
                  ${filters.fabrics.includes(fabric)
                    ? 'bg-maroon-700 border-maroon-700'
                    : 'border-gray-300 dark:border-maroon-700 group-hover:border-maroon-700'
                  }`}
              >
                {filters.fabrics.includes(fabric) && (
                  <svg className="w-2 h-2 text-cream-100" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span
                onClick={() => handleFabric(fabric)}
                className={`text-sm font-body cursor-pointer transition-colors
                  ${filters.fabrics.includes(fabric)
                    ? 'text-maroon-700 dark:text-gold-300 font-medium'
                    : 'text-gray-600 dark:text-cream-300 group-hover:text-maroon-700 dark:group-hover:text-gold-300'
                  }`}
              >
                {fabric}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="gold-divider mb-6" />

      {/* Colors */}
      <div className="mb-6">
        <h3 className="font-body text-[10px] tracking-widest uppercase text-gray-500 dark:text-cream-400 font-medium mb-3">Color</h3>
        <div className="flex flex-wrap gap-2">
          {COLORS.map(color => {
            const colorMap = {
              'Red': '#8B0000', 'Navy Blue': '#001F54', 'Ivory': '#FFFFF0', 'Mustard': '#FFDB58',
              'Teal': '#008080', 'Purple': '#800080', 'White': '#F0F0F0', 'Green': '#006400',
              'Pink': '#FFB6C1', 'Orange': '#FF6600', 'Peach': '#FFCBA4', 'Magenta': '#FF00FF', 'Olive': '#6B7C40'
            };
            const isSelected = filters.colors.includes(color);
            return (
              <button
                key={color}
                onClick={() => handleColor(color)}
                title={color}
                className={`relative w-6 h-6 rounded-full border-2 transition-all ${isSelected ? 'border-maroon-700 scale-110' : 'border-gray-200 dark:border-maroon-700 hover:scale-110'}`}
                style={{ backgroundColor: colorMap[color] || '#ccc' }}
              >
                {isSelected && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-white drop-shadow" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
