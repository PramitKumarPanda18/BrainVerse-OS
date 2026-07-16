const categories = [
  "All",
  "Study",
  "Project",
  "Career",
];

const FilterBar = ({
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <div className="filter-bar">

      <label>Category</label>

      <select
        value={selectedCategory}
        onChange={(e) =>
          setSelectedCategory(e.target.value)
        }
      >
        {categories.map((category) => (
          <option
            key={category}
            value={category}
          >
            {category}
          </option>
        ))}
      </select>

    </div>
  );
};

export default FilterBar;