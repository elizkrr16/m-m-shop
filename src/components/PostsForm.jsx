import { useState } from 'react';
import { createPost, updatePost } from '../api';

function PostsForm({ onPostCreated, editingPost, onEditingComplete }) {
  const [title, setTitle] = useState(editingPost?.title || '');
  const [body, setBody] = useState(editingPost?.body || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      setError('Заполните все поля');
      return;
    }

    try {
      setLoading(true);
      setError('');

      if (editingPost) {
        const res = await updatePost(editingPost.id, { title, body });
        onEditingComplete(res);
      } else {
        const res = await createPost({ title, body });
        onPostCreated(res);
      }

      setTitle('');
      setBody('');
    } catch (e) {
      setError('Ошибка при сохранении поста');
    } finally {
      setLoading(false);
    }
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
      <button className="btn-primary" type="submit" disabled={loading}>
        {editingPost ? 'Сохранить изменения' : 'Добавить новость'}
      </button>
      {error && <p className="posts-error">{error}</p>}
    </form>
  );
}

export default PostsForm;
