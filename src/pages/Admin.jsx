import { useEffect, useState } from 'react';
import { useAuth } from '../store/hooks/useAuth';
import { useProducts } from '../store/hooks/useProducts';

export default function Admin() {
  const { user } = useAuth();
  const {
    items,
    loading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
  } = useProducts();
  const [form, setForm] = useState({
    id: null,
    name: '',
    price: '',
    description: '',
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  if (!user || user.role !== 'admin') {
    return <div>Доступ только для администратора</div>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      name: form.name,
      price: Number(form.price),
      description: form.description,
      inStock: true,
    };

    if (form.id) {
      updateProduct(form.id, data);
    } else {
      createProduct(data);
    }

    setForm({ id: null, name: '', price: '', description: '' });
  };

  const startEdit = (product) => {
    setForm({
      id: product.id,
      name: product.name,
      price: product.price,
      description: product.description,
    });
  };

  if (loading) return <div>Загрузка...</div>;

  return (
    <div className="admin">
      <h1>Панель администратора</h1>

      <form onSubmit={handleSubmit} className="admin-form">
        <input
          placeholder="Название"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Цена"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <textarea
          placeholder="Описание"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />
        <button type="submit">
          {form.id ? 'Сохранить изменения' : 'Добавить товар'}
        </button>
      </form>

      {error && <div className="error">{error}</div>}

      <table className="admin-table">
        <thead>
          <tr>
            <th>Название</th>
            <th>Цена</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {items.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.price} ₽</td>
              <td>
                <button onClick={() => startEdit(p)}>Редактировать</button>
                <button onClick={() => deleteProduct(p.id)}>
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
