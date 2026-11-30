
import { useState } from "react";

// Components
import CategoryList from "../components/Categories/CategoryList";
import CategoryForm from "../components/Categories/CategoryForm";

// API Services
import {
  createCategory,
  updateCategory,
  deleteCategory,
} from "../services/categoryService";

const CategoriesPage = ({ categories, setCategories }) => {
  // Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Category being edited
  const [editingCategory, setEditingCategory] = useState(null);

  // Open create form
  const handleCreate = () => {
    setEditingCategory(null);
    setIsFormOpen(true);
  };

  // Open update form
  const handleUpdate = (category) => {
    setEditingCategory(category);
    setIsFormOpen(true);
  };

  // Create or update category
  const handleSubmit = async (data) => {
    try {
      if (editingCategory) {
        const response = await updateCategory(editingCategory.id, data);

        setCategories((prev) =>
          prev.map((category) =>
            category.id === editingCategory.id
              ? response.data
              : category
          )
        );
      } else {
        const response = await createCategory(data);

        setCategories((prev) => [...prev, response.data]);
      }

      setIsFormOpen(false);
      setEditingCategory(null);

    } catch (error) {
      console.error("Error saving category:", error);
    }
  };

  // Delete category
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) return;

    try {
      await deleteCategory(id);

      setCategories((prev) =>
        prev.filter((category) => category.id !== id)
      );

    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  return (
    <>
      {/* Categories List */}
      <CategoryList
        categories={categories}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
      />

      {/* Create / Update Modal */}
      <CategoryForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingCategory(null);
        }}
        onSubmit={handleSubmit}
        editingCategory={editingCategory}
      />
    </>
  );
};

export default CategoriesPage;
