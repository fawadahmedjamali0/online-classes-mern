export const generatedColumns = (props) => {
  // Generate columns dynamically based on props
  if (!props || !props.data || props.data.length === 0) return [];

  // Take keys from the first data object (excluding id)
  const keys = Object.keys(props.data[0]).filter((key) => key !== "id");

  return keys.map((key) => ({
    title: key.charAt(0).toUpperCase() + key.slice(1),
    dataIndex: key,
    key: key,
    sorter: props.sortableColumns?.includes(key) ? (a, b) => a[key].localeCompare(b[key]) : false,
    filters: props.filterableColumns?.includes(key)
      ? [...new Set(props.data.map((item) => item[key]))].map((value) => ({
          text: value,
          value: value,
        }))
      : null,
    onFilter: props.filterableColumns?.includes(key)
      ? (value, record) => record[key] === value
      : null,
  }));
};
