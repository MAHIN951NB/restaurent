import { Dropdown, DropdownItem } from "flowbite-react";
import { useNavigate } from "react-router";

const DropdownMenu = ({ data = [] }) => {
  const navigate = useNavigate();
  const uniqueCategories = [
    ...new Set(data.map((item) => item.category).filter(Boolean)),
  ];

  return (
    <Dropdown label="Browse">
      <DropdownItem onClick={() => navigate("/home/categories")}>
        All Categories
      </DropdownItem>
      {uniqueCategories.map((category) => (
        <DropdownItem
          key={category}
          onClick={() =>
            navigate(`/home/categories/filter/${encodeURIComponent(category)}`)
          }
        >
          {category}
        </DropdownItem>
      ))}
    </Dropdown>
  );
};

export default DropdownMenu;
