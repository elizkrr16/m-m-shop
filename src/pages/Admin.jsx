import { useEffect, useState } from 'react';
import { getPosts, deletePost } from '../api';
import LoadingSpinner from '../components/LoadingSpinner';
import PostsForm from '../components/PostsForm';

function Admin() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [editingPost, setEditingPost] = useState(null);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getPosts(10);
      setPosts(data);
    } catch (e) {
      setError('Не удалось загрузить посты');
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = (newPost) => {
    setPosts((prev) => [{ ...newPost, id: Date.now() }, ...prev]);
  };

  const handleEditingComplete = (updatedPost) => {
    setPosts((prev) => prev.map((p) => (p.id === editingPost.id ? updatedPost : p)));
    setEditingPost(null);
  };

  const handleDelete = async (id) => {
    try {
      setLoading(true);
      await deletePost(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (e) {
      setError('Не удалось удалить пост');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="main admin-page">
      <section className="section">
        <h1 className="section-title">Панель управления новостями</h1>

        <div className="admin-grid">
          <div className="admin-form-box">
            <h2>Добавить новость</h2>
            <PostsForm
              onPostCreated={handlePostCreated}
              editingPost={editingPost}
              onEditingComplete={handleEditingComplete}
            />
            {editingPost && (
              <button
                className="btn-secondary"
                onClick={() => setEditingPost(null)}
              >
                Отменить редактирование
              </button>
            )}
          </div>

          <div className="admin-posts-box">
            <h2>Опубликованные новости</h2>
            {loading && <LoadingSpinner />}
            {error && <p className="posts-error">{error}</p>}

            <ul className="posts-list">
              {posts.map((post) => (
                <li key={post.id} className="posts-item">
                  <h3 className="posts-item-title">{post.title}</h3>
                  <p className="posts-item-body">{post.body}</p>
                  <div className="posts-actions">
                    <button
                      className="posts-action"
                      onClick={() => setEditingPost(post)}
                    >
                      Редактировать
                    </button>
                    <button
                      className="posts-action posts-action--danger"
                      onClick={() => handleDelete(post.id)}
                    >
                      Удалить
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Admin;
