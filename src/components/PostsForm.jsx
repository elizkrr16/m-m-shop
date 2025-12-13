import React, { useEffect, useMemo, useState } from 'react';

export default function PostsForm({ onSubmit, initialData, onCancel }) {
  const safeInitial = useMemo(() => (initialData && typeof initialData === 'object' ? initialData : null), [initialData]);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [image, setImage] = useState('');

  useEffect(() => {
    setTitle(safeInitial?.title || '');
    setBody(safeInitial?.body || '');
    setImage(safeInitial?.image || '');
  }, [safeInitial]);

  const isEditing = Boolean(safeInitial?.id);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.({ title, body, image });
  };

  return (
    <form className="posts-form" onSubmit={handleSubmit}>
      <input
        className="posts-input"
        placeholder="Заголовок"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="posts-textarea"
        placeholder="Текст новости"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={5}
      />

      <input
        className="posts-input"
        placeholder="URL картинки (необязательно)"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <div className="posts-actions">
        <button className="posts-action" type="submit">
          {isEditing ? 'Сохранить' : 'Создать'}
        </button>

        {isEditing ? (
          <button className="posts-action" type="button" onClick={() => onCancel?.()}>
            Отмена
          </button>
        ) : null}
      </div>
    </form>
  );
}
