import { Link } from "react-router-dom";

function Sidebar({ categories }) {
  return (
    <aside className="w-64 bg-gray-100 border-r p-6">
      <h2 className="text-xl font-bold mb-6">Categories</h2>
      <nav>
        <ul className="space-y-3">
          {categories.map((cat) => (
            <li key={cat.slug}>
              <Link
                to={`/category/${cat.slug}`}
                className="block px-2 py-1 rounded hover:bg-blue-100 hover:text-blue-700 transition"
              >
                {cat.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
