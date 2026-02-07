export const filterData = (data, filters) => {
  let filtered = [...data];

  if (filters.category) {
    filtered = filtered.filter((item) => item.category === filters.category);
  }

  return filtered;
};

// NEW: Group data for PieChart
export const groupByCategory = (data) => {
  const map = {};

  data.forEach((item) => {
    if (!map[item.category]) {
      map[item.category] = 0;
    }
    map[item.category] += item.value;
  });

  return Object.keys(map).map((key) => ({
    category: key,
    value: map[key],
  }));
};
