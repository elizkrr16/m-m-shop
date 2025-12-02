import { useEffect, useState } from "react";
import { useAuth } from "../store/hooks/useAuth";
import { useProducts } from "../store/hooks/useProducts";
import { usePosts } from "../hooks/usePosts";
import { usePostMutations } from "../hooks/usePostMutations";

export default function Admin() {
  const { user } = useAuth();

  // ТОВАРЫ (Redux Toolkit)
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
    name: "",
    price: "",
    description: "",
  });

  // НОВОСТИ (React Query)
  const {
    data: posts = [],
    isLoading: postsLoading,
    isError: postsError,
  } = usePosts();
  const { createPost, updatePost, deletePost } = usePostMutations();

  const [editingPost, setEditingPost] = useState(null);
  const [postTitle, setPostTitle] = useState("");
  const [postBody, setPostBody] = useState("");
  const [postStatus, setPostStatus] = useState("");
  const [postError, setPostError] = useState("");

  // Загрузка товаров при открытии панели
  useEffect(() => {
    fetchProducts();
  }, []);

  // Подстановка редактируемой новости в форму
  useEffect(() => {
    if (editingPost) {
      setPostTitle(editingPost.title || "");
      setPostBody(editingPost.body || "");
    } else {
      setPostTitle("");
      setPostBody("");
    }
  }, [editingPost]);

  if (!user || user.role !== "admin") {
    return <div>Доступ только для администратора</div>;
  }

  /* ====== ТОВАРЫ ====== */

  const handleProductSubmit = (e) => {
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

    setForm({ id: null, name: "", price: "", description: "" });
  };

  const startEditProduct = (product) => {
    setForm({
      id: product.id,
      name: product.name,
      price: product.price,
      description: product.description,
    });
  };

  /* ====== НОВОСТИ ====== */

  const resetPostForm = () => {
    setEditingPost(null);
    setPostTitle("");
    setPostBody("");
    setPostError("");
    setPostStatus("");
  };

  const handlePostSubmit = (e) => {
    e.preventDefault();
    setPostError("");
    setPostStatus("");

    if (!postTitle.trim() || !postBody.trim()) {
      setPostError("Заполните заголовок и текст новости.");
      return;
    }

    const data = {
      title: postTitle.trim(),
      body: postBody.trim(),
    };

    if (editingPost) {
      updatePost.mutate(
        { id: editingPost.id, data },
        {
          onSuccess: () => {
            setPostStatus("Новость обновлена.");
            resetPostForm();
          },
          onError: () => {
            setPostError("Ошибка при обновлении новости.");
          },
        }
      );
    } else {
      createPost.mutate(data, {
        onSuccess: () => {
          setPostStatus("Новость добавлена.");
          setPostTitle("");
          setPostBody("");
        },
        onError: () => {
          setPostError("Ошибка при создании новости.");
        },
      });
    }
  };

  const startEditPost = (post) => {
    setEditingPost(post);
    setPostStatus("");
    setPostError("");
  };

  const handleDeletePost = (id) => {
    if (!window.confirm("Удалить эту новость?")) return;

    setPostStatus("");
    setPostError("");

    deletePost.mutate(id, {
      onSuccess: () => {
        setPostStatus("Новость удалена.");
      },
      onError: () => {
        setPostError("Ошибка при удалении новости.");
      },
    });
  };

  /* ====== РЕНДЕР ====== */

  if (loading) return <div>Загрузка...</div>;

  return (
    <main className="page">
      <div className="admin">
        <h1>Панель администратора</h1>

        {/* Блок: управление товарами (как было, но в коробочке) */}
        <section className="admin__form-box" style={{ marginBottom: 32 }}>
          <h2 className="admin__form-title">
            {form.id ? "Редактировать товар" : "Добавить товар"}
          </h2>

          <form onSubmit={handleProductSubmit} className="admin-form">
            <input
              className="posts-input"
              placeholder="Название"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              className="posts-input"
              placeholder="Цена"
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />
            <textarea
              className="posts-textarea"
              placeholder="Описание"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
            <button className="btn-primary btn-primary--large" type="submit">
              {form.id ? "Сохранить изменения" : "Добавить товар"}
            </button>
          </form>

          {error && <div className="posts-error">{error}</div>}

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
                    <button onClick={() => startEditProduct(p)}>
                      Редактировать
                    </button>
                    <button onClick={() => deleteProduct(p.id)}>
                      Удалить
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Блок: управление новостями (React Query) */}
        <div className="admin__layout">
          {/* Форма новости */}
          <section className="admin__form-box">
            <h2 className="admin__form-title">
              {editingPost ? "Редактировать новость" : "Создать новость"}
            </h2>

            <form className="posts-form" onSubmit={handlePostSubmit}>
              <input
                className="posts-input"
                placeholder="Заголовок новости"
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
              />
              <textarea
                className="posts-textarea"
                placeholder="Текст новости"
                rows={5}
                value={postBody}
                onChange={(e) => setPostBody(e.target.value)}
              />

              <button
                className="btn-primary btn-primary--large"
                type="submit"
                disabled={createPost.isLoading || updatePost.isLoading}
              >
                {editingPost ? "Сохранить новость" : "Добавить новость"}
              </button>

              {editingPost && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={resetPostForm}
                >
                  Отменить редактирование
                </button>
              )}

              {postError && <p className="posts-error">{postError}</p>}
              {postStatus && <p className="posts-status">{postStatus}</p>}
            </form>
          </section>

          {/* Список новостей */}
          <section className="admin__posts-box">
            <h2 className="admin__posts-title">Новости</h2>

            {postsLoading && (
              <p className="posts-status">Загрузка новостей...</p>
            )}
            {postsError && (
              <p className="posts-error">Не удалось загрузить новости.</p>
            )}
            {!postsLoading && !postsError && posts.length === 0 && (
              <p className="posts-status">Пока нет ни одной новости.</p>
            )}

            <ul className="posts-list">
              {posts.map((post) => (
                <li key={post.id} className="posts-item">
                  <h3 className="posts-item-title">{post.title}</h3>
                  <p className="posts-item-body">{post.body}</p>
                  <div className="posts-actions">
                    <button
                      type="button"
                      className="posts-action"
                      onClick={() => startEditPost(post)}
                    >
                      Изменить
                    </button>
                    <button
                      type="button"
                      className="posts-action posts-action--danger"
                      onClick={() => handleDeletePost(post.id)}
                    >
                      Удалить
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
