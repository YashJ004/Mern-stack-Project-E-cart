// Category controller for handling category-related operations in the MERN stack backend
import Category from "../Models/Category.js";
import multer from "multer"; // For handling file uploads
import fs from "fs"; // File system module to handle file operations and deletions
import path from "path"; // For handling file paths

// Configure multer for category image uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = 'backend/uploads/categories/';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        cb(null, dir); // Directory to save uploaded files
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'category-' + uniqueSuffix + path.extname(file.originalname)); // Unique filename
    }
});

// File filter to allow only image files
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Only image files are allowed!'), false);
    }
};

// Create multer upload instance
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Creates a new category
export const createCategory = async (req, res) => {
    try {
        const { name, description, parentCategoryName, parentCategoryId } = req.body;

        // Validate required fields
        if (!name) {
            return res.status(400).json({ message: "Category name is required" });
        }

        // Check if category already exists
        const existingCategory = await Category.findOne({ name });
        if (existingCategory) {
            return res.status(400).json({ message: "Category already exists" });
        }

        // If parentCategoryId is provided, verify it exists
        if (parentCategoryId) {
            const parentCategory = await Category.findById(parentCategoryId);
            if (!parentCategory) {
                return res.status(404).json({ message: "Parent category not found" });
            }
        }

        // Create new category
        const newCategory = new Category({
            name,
            description,
            parentCategoryName,
            parentCategoryId
        });

        await newCategory.save();

        console.log('New category created:', {
            id: newCategory._id,
            name: newCategory.name,
            description: newCategory.description,
            parentCategoryName: newCategory.parentCategoryName,
            parentCategoryId: newCategory.parentCategoryId
        });

        res.status(201).json({ message: "Category created successfully", category: newCategory });
    } catch (error) {
        console.error("Error creating category:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// Retrieves all categories
export const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find();
        res.json(categories);
    } catch (error) {
        console.error("Error getting categories:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// Retrieves a single category by ID
export const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await Category.findById(id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.json(category);
    } catch (error) {
        console.error("Error getting category:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// Updates a category
export const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, parentCategoryName, parentCategoryId } = req.body;

        const category = await Category.findById(id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        // Check if new name conflicts with existing category
        if (name && name !== category.name) {
            const existingCategory = await Category.findOne({ name });
            if (existingCategory) {
                return res.status(400).json({ message: "Category name already exists" });
            }
        }

        // If parentCategoryId is provided, verify it exists
        if (parentCategoryId) {
            const parentCategory = await Category.findById(parentCategoryId);
            if (!parentCategory) {
                return res.status(404).json({ message: "Parent category not found" });
            }
        }

        // Update fields
        if (name !== undefined) category.name = name;
        if (description !== undefined) category.description = description;
        if (parentCategoryName !== undefined) category.parentCategoryName = parentCategoryName;
        if (parentCategoryId !== undefined) category.parentCategoryId = parentCategoryId;

        await category.save();

        console.log(`Category ${id} updated:`, {
            name: category.name,
            description: category.description,
            parentCategoryName: category.parentCategoryName,
            parentCategoryId: category.parentCategoryId
        });

        res.json({ message: "Category updated successfully", category });
    } catch (error) {
        console.error("Error updating category:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// Deletes a category
export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;

        const category = await Category.findById(id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        // Check if category has subcategories
        const subcategories = await Category.find({ parentCategoryId: id });
        if (subcategories.length > 0) {
            return res.status(400).json({ message: "Cannot delete category with subcategories" });
        }

        await Category.findByIdAndDelete(id);

        console.log(`Category ${id} deleted`);

        res.json({ message: "Category deleted successfully" });
    } catch (error) {
        console.error("Error deleting category:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// Retrieves subcategories of a parent category
export const getSubcategories = async (req, res) => {
    try {
        const { parentId } = req.params;
        const subcategories = await Category.find({ parentCategoryId: parentId });
        res.json(subcategories);
    } catch (error) {
        console.error("Error getting subcategories:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// Retrieves top-level categories (no parent)
export const getTopLevelCategories = async (req, res) => {
    try {
        const topLevelCategories = await Category.find({ parentCategoryId: null });
        res.json(topLevelCategories);
    } catch (error) {
        console.error("Error getting top-level categories:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// Upload category image
export const uploadCategoryImage = [
    upload.single('image'), // Middleware to handle single file upload
    async (req, res) => {
        try {
            const { id } = req.params; // Category ID from URL params

            // Check if file was uploaded
            if (!req.file) {
                return res.status(400).json({ message: "No image file provided" });
            }

            // Find the category
            const category = await Category.findById(id);
            if (!category) {
                return res.status(404).json({ message: "Category not found" });
            }

            // Delete old image if it exists
            if (category.image && fs.existsSync(category.image)) {
                fs.unlinkSync(category.image);
            }

            // Update category's image field with the relative file path
            category.image = req.file.path; // e.g., 'uploads/categories/category-1234567890.jpg'
            await category.save();

            console.log(`Image uploaded for category ${id}: ${req.file.path}`);

            res.json({
                message: "Category image uploaded successfully",
                image: category.image
            });
        } catch (error) {
            console.error("Error uploading category image:", error);
            res.status(500).json({ message: "Server error" });
        }
    }
];

// Remove category image from filesystem
const removeCategoryImage = async (req, res) => {
    try {
        const { id } = req.params; // Category ID from URL params

        // Find the category
        const category = await Category.findById(id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        // Check if category has an image
        if (!category.image) {
            return res.status(400).json({ message: "No image to remove" });
        }


        // Delete image file from filesystem
        if (fs.existsSync(category.image)) {
            fs.unlinkSync(category.image);
        }

        // Set image field to empty
        category.image = '';
        await category.save();

        console.log(`Image removed for category ${id}`);

        res.json({
            message: "Category image removed successfully"
        });
    } catch (error) {
        console.error("Error removing category image:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// Retrieves a single category by name
export const getCategoryByName = async (req, res) => {
    try {
        const { name } = req.params;
        const category = await Category.findOne({ name });
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        res.json(category);
    } catch (error) {
        console.error("Error getting category by name:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// Retrieves the parent category of a given category ID
export const getParentCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await Category.findById(id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }
        if (!category.parentCategoryId) {
            return res.status(404).json({ message: "No parent category" });
        }
        const parentCategory = await Category.findById(category.parentCategoryId);
        if (!parentCategory) {
            return res.status(404).json({ message: "Parent category not found" });
        }
        res.json(parentCategory);
    } catch (error) {
        console.error("Error getting parent category:", error);
        res.status(500).json({ message: "Server error" });
    }
};

// Exports category controller functions as an object
const CategoryControll = {
    createCategory,
    getAllCategories,
    getCategoryById,
    getCategoryByName,
    getParentCategory,
    updateCategory,
    deleteCategory,
    getSubcategories,
    getTopLevelCategories,
    uploadCategoryImage,
    removeCategoryImage
};

export default CategoryControll;
