import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts, removeProduct } from "../../api/apiProduct";

const ManagementProduct = () => {
  const [products, setProduct] = useState([]);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProduct(data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);
  const handleDelete = async (id) => {
    if (confirm("Bạn muốn xóa kh")) {
      await removeProduct(id);
      alert("Xóa Ok");
      fetchProducts();
    }
  };

  return (
    <div>
      <div>
        <h2>Danh sách sản phẩm</h2>
        <Link to="/admin/product/create" className="btn btn-primary">
          Thêm sản phẩm
        </Link>
        <div className="table-responsive">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Tên sản phẩm</th>
                <th>Giá</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {products?.map((p) => (
                <tr key={p.id}>
                  <td>{p.title}</td>
                  <td>{p.price}</td>
                  <td>
                    <Link
                      to={`/admin/product/edit/${p.id}`}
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

export default ManagementProduct;
