export default function CategoryFilter({ onChange }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label>Category: </label>

      <select
        onChange={(e) => onChange(e.target.value)}
        aria-label="Select Category"
      >
        <option value="">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Books">Books</option>
        <option value="Clothing">Clothing</option>
      </select>
    </div>
  );
}
