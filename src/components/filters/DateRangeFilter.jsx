function DateRangeFilter({ onChange }) {
  return (
    <div>
      <label>From:</label>
      <input
        type="date"
        onChange={(e) =>
          onChange((prev) => ({ ...prev, startDate: e.target.value }))
        }
      />

      <label>To:</label>
      <input
        type="date"
        onChange={(e) =>
          onChange((prev) => ({ ...prev, endDate: e.target.value }))
        }
      />
    </div>
  );
}

export default DateRangeFilter;
