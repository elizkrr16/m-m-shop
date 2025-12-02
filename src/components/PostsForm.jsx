import { usePostForm } from '../hooks/usePostForm';

function PostsForm({
  onPostCreated,
  editingPost,
  onEditingComplete,
  isSubmitting,
  onCancelEdit,
}) {
  const { title, body, setTitle, setBody, reset } = usePostForm(editingPost);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    const payload = { title, body };

    if (editingPost) {
      onEditingComplete(payload);
    } else {
      onPostCreated(payload);
    }

    reset();
  };

  return (
    <form className="posts-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="posts-input"
        placeholder="Заголовок новости"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="posts-textarea"
        placeholder="Текст новости"
        rows={4}
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <button className="btn-primary" type="submit" disabled={isSubmitting}>
        {editingPost ? 'Сохранить изменения' : 'Добавить новость'}
      </button>
      {editingPost && (
        <button
          type="button"
          className="btn-secondary"
          onClick={() => {
            reset();
            onCancelEdit?.();
          }}
        >
          Отменить редактирование
        </button>
      )}
    </form>
  );
}

export default PostsForm;
