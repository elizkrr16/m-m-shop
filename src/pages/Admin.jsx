import LoadingSpinner from '../components/LoadingSpinner';
import PostsForm from '../components/PostsForm';
import { useAdminPosts } from '../hooks/useAdminPosts';

function Admin() {
  const {
    posts,
    isLoading,
    isError,
    error,
    isFetching,
    editingPost,
    handlePostCreated,
    handleEditingComplete,
    handleDelete,
    startEdit,
    cancelEdit,
    isCreating,
    isUpdating,
    isDeleting,
  } = useAdminPosts();

  const isSubmitting = isCreating || isUpdating;

  return (
    <main className="main admin-page">
      <section className="section">
        <h1 className="section-title">Панель управления новостями</h1>

        <div className="admin-grid">
          <div className="admin-form-box">
            <h2>{editingPost ? 'Редактировать новость' : 'Добавить новость'}</h2>
            <PostsForm
              onPostCreated={handlePostCreated}
              editingPost={editingPost}
              onEditingComplete={handleEditingComplete}
              onCancelEdit={cancelEdit}
              isSubmitting={isSubmitting}
            />
          </div>

          <div className="admin-posts-box">
            <h2>Опубликованные новости</h2>

            {isLoading && <LoadingSpinner />}

            {isError && (
              <p className="posts-error">
                {error?.message || 'Не удалось загрузить посты'}
              </p>
            )}

            {!isLoading && !isError && (
              <>
                {isFetching && (
                  <p className="posts-status">Обновление данных...</p>
                )}

                <ul className="posts-list">
                  {posts.map((post) => (
                    <li key={post.id} className="posts-item">
                      <h3 className="posts-item-title">{post.title}</h3>
                      <p className="posts-item-body">{post.body}</p>
                      <div className="posts-actions">
                        <button
                          className="posts-action"
                          type="button"
                          onClick={() => startEdit(post)}
                          disabled={isSubmitting}
                        >
                          Редактировать
                        </button>
                        <button
                          className="posts-action posts-action--danger"
                          type="button"
                          onClick={() => handleDelete(post.id)}
                          disabled={isDeleting}
                        >
                          Удалить
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Admin;
