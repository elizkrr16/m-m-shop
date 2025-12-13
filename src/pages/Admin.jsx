import React, { useEffect } from 'react';

import PostsForm from '../components/PostsForm.jsx';

import { useAppDispatch } from '../store/hooks/useAppDispatch.js';
import { useAppSelector } from '../store/hooks/useAppSelector.js';

import { fetchPostsThunk, createPostThunk, updatePostThunk, deletePostThunk } from '../store/thunks/postsThunks.js';
import { setEditingPost, clearError } from '../store/slices/postsSlice.js';
import { selectPostsItems } from '../store/selectors/postsSelectors.js';

export default function Admin() {
  const dispatch = useAppDispatch();

  const posts = useAppSelector(selectPostsItems);
  const loading = useAppSelector((state) => state.posts.loading);
  const error = useAppSelector((state) => state.posts.error);
  const editingPost = useAppSelector((state) => state.posts.editingPost);

  useEffect(() => {
    if (!posts || posts.length === 0) {
      dispatch(fetchPostsThunk(10));
    }
  }, [dispatch, posts?.length]);

  const handleSubmit = async (data) => {
    dispatch(clearError());

    if (editingPost?.id) {
      await dispatch(updatePostThunk({ id: editingPost.id, data })).unwrap();
      dispatch(setEditingPost(null));
    } else {
      await dispatch(createPostThunk(data)).unwrap();
    }
  };

  const handleDelete = async (id) => {
    dispatch(clearError());
    await dispatch(deletePostThunk(id)).unwrap();
  };

  return (
    <main className="page admin-page">
      <div className="admin-topbar">
        <h1 className="pagetitle">Админ-панель</h1>

        <button className="posts-action" onClick={() => dispatch(fetchPostsThunk(10))} disabled={loading}>
          Обновить
        </button>
      </div>

      <div className="admin-grid">
        <section className="admin-form-box">
          <h2>{editingPost ? 'Редактирование новости' : 'Создание новости'}</h2>

          {error ? <p className="posts-error">{error}</p> : null}

          <PostsForm
            initialData={editingPost}
            onSubmit={handleSubmit}
            onCancel={() => dispatch(setEditingPost(null))}
          />
        </section>

        <section className="admin-posts-box">
          <h2>Новости</h2>

          {loading ? <div className="posts-status">Загрузка...</div> : null}

          <ul className="posts-list">
            {posts.map((post) => (
              <li key={post.id} className="posts-item">
                {post.image ? <img className="post-image" src={post.image} alt={post.title} /> : null}

                <div className="posts-item-content">
                  <h3 className="posts-item-title">{post.title}</h3>
                  <p className="posts-item-body">
                    {String(post.body || '').slice(0, 160)}
                    {String(post.body || '').length > 160 ? '...' : ''}
                  </p>

                  <div className="posts-actions">
                    <button className="posts-action" onClick={() => dispatch(setEditingPost(post))}>
                      Редактировать
                    </button>
                    <button className="posts-action posts-action--danger" onClick={() => handleDelete(post.id)}>
                      Удалить
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
