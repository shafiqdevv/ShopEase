
import { Plus, Pencil, Trash2 } from "lucide-react";

const CategoryList = ({
  categories,
  onCreate,
  onUpdate,
  onDelete,
}) => {
  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-10">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Categories
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your product categories.
          </p>
        </div>

        {/* Create Category Button */}
        <button
          onClick={onCreate}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus size={20} />
          Create Category
        </button>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm"
          >
            {/* Category Image */}
            <img
              src={category.image || "https://placehold.co/600x400?text=Category"}
              alt={category.name}
              className="w-full h-48 object-cover"
            />

            {/* Category Details */}
            <div className="p-5">

              <h3 className="text-lg font-semibold text-gray-900">
                {category.name}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                {category.slug}
              </p>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 mt-5">

                <button
                  onClick={() => onUpdate(category)}
                  className="flex-1 flex items-center justify-center gap-2 border border-blue-600 text-blue-600 py-2 rounded-lg hover:bg-blue-50 transition"
                >
                  <Pencil size={16} />
                  Update
                </button>

                <button
                  onClick={() => onDelete(category.id)}
                  className="flex-1 flex items-center justify-center gap-2 border border-red-500 text-red-500 py-2 rounded-lg hover:bg-red-50 transition"
                >
                  <Trash2 size={16} />
                  Delete
                </button>

              </div>
            </div>
          </div>
        ))}

      </div>

      {/* Empty State */}
      {categories.length === 0 && (
        <div className="text-center py-16 text-gray-500">
          No categories found. Create your first category.
        </div>
      )}

    </section>
  );
};

export default CategoryList;
