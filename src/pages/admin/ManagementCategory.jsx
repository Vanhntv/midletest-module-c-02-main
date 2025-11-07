import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../../api/apiProduct";
import { getCategories, removeCategory } from "../../api/apiCategory";

const ManagementCategory = () => {
  const [category, setCategory] = useState([]);
  const [products, setProduct] = useState([]);

  const fetchCategories = async () => {
    try {
      const categories = await getCategories();
      const data = await getProducts();
      setProduct(data);
      setCategory(categories);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchCategories();
  }, []);
  const handleDelete = async (id) => {
    const checkProduct = products.some(
      (p) => Number(p.categoryId) === Number(id)
    );
    if (checkProduct) {
      alert("Không thể xóa danh mục này khi đang có sản phẩm");
      return;
    }
    if (confirm("Bạn muốn xóa kh")) {
      await removeCategory(id);
      alert("Xóa Ok");
      fetchCategories();
    }
  };

  return (
    <div>
      <div>
        <h2>Danh sách danh mục</h2>
        <Link to="/admin/category/create" className="btn btn-primary">
          Thêm danh mục
        </Link>
        <div className="table-responsive">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Tên danh mục</th>
                <th>Slug</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {category?.map((p) => (
                <tr key={p.id}>
                  <td>{p.title}</td>
                  <td>{p.slug}</td>
                  <td>
                    <Link
                      to={`/admin/category/edit/${p.id}`}
                      className="btn btn-warning btn-sm me-2"
                    >
                      Sửa
                    </Link>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="btn btn-danger btn-sm"
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManagementCategory;
