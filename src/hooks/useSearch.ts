import { useState, useMemo } from 'react';

interface SearchableItem {
  id: string;
  title: string;
  description: string;
  tags?: string[];
  category?: string;
  [key: string]: any;
}

interface UseSearchProps<T extends SearchableItem> {
  items: T[];
  searchFields?: (keyof T)[];
  filterFields?: {
    [key: string]: (item: T) => any;
  };
}

export function useSearch<T extends SearchableItem>({
  items,
  searchFields = ['title', 'description', 'tags'],
  filterFields = {}
}: UseSearchProps<T>) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<Record<string, any>>({});

  const filteredItems = useMemo(() => {
    let filtered = items;

    // Apply search query
    if (query.trim()) {
      const searchTerm = query.toLowerCase().trim();
      filtered = filtered.filter(item => 
        searchFields.some(field => {
          const value = item[field];
          if (Array.isArray(value)) {
            return value.some(v => 
              String(v).toLowerCase().includes(searchTerm)
            );
          }
          return String(value || '').toLowerCase().includes(searchTerm);
        })
      );
    }

    // Apply filters
    Object.entries(filters).forEach(([filterKey, filterValue]) => {
      if (filterValue !== '' && filterValue !== 'all' && filterValue != null) {
        const filterFn = filterFields[filterKey];
        if (filterFn) {
          filtered = filtered.filter(item => filterFn(item) === filterValue);
        } else {
          // Default filter by exact match
          filtered = filtered.filter(item => item[filterKey] === filterValue);
        }
      }
    });

    return filtered;
  }, [items, query, filters, searchFields, filterFields]);

  const updateFilter = (key: string, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setQuery('');
    setFilters({});
  };

  const searchStats = {
    total: items.length,
    filtered: filteredItems.length,
    hasActiveFilters: query.trim() !== '' || Object.values(filters).some(v => v !== '' && v !== 'all' && v != null)
  };

  return {
    query,
    setQuery,
    filters,
    updateFilter,
    clearFilters,
    filteredItems,
    searchStats
  };
}