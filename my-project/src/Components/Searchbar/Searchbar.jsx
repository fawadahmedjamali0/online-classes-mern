import { Input } from "antd";

const { Search } = Input;

const Searchbar = ({ onSearch }) => {
return (
    <Search
    placeholder="Search courses..."
    allowClear
    enterButton="Search"
    size="large"
      onSearch={onSearch} // callback when user presses enter or clicks button
    style={{ maxWidth: 400, marginBottom: 20 }}
    />
);
};

export default Searchbar;
