import React, { useEffect } from 'react';

import LoadingSpinner from '../components/LoadingSpinner';

import { useAppDispatch } from '../store/hooks/useAppDispatch.js';
import { useAppSelector } from '../store/hooks/useAppSelector.js';

import { fetchPostsThunk } from '../store/thunks/postsThunks.js';
import { selectPostsItems } from '../store/selectors/postsSelectors.js';

export default function News() {
  const dispatch = useAppDispatch();

  const posts = useAppSelector(selectPostsItems);
  const loading = useAppSelector((state) => state.posts.loading);
  const error = useAppSelector((state) => state.posts.error);

  useEffect(() => {
    if (!posts || posts.length === 0) {
      dispatch(fetchPostsThunk(6));
    }
  }, [dispatch, posts?.length]);

  if (loading && (!posts || posts.length === 0)) {
    return (
      <main className="page news-page">
        <LoadingSpinner />
      </main>
    );
  }

  if (error && (!posts || posts.length === 0)) {
    return (
      <main className="page news-page">
        <h1 className="pagetitle">Новости</h1>
        <p className="news-error">{error}</p>
      </main>
    );
  }

  return (
    <main className="page news-page">
      <div className="news-topbar">
        <h1 className="pagetitle">Новости</h1>
        <button className="news-refresh" onClick={() => dispatch(fetchPostsThunk(6))}>
          Обновить
        </button>
      </div>

      {error ? <p className="news-error">{error}</p> : null}

      <div className="news-grid">
        {posts.map((post) => (
          <article key={post.id} className="news-card">
            <div className="news-card__image-wrapper">
              {post.image ? (
                <img className="news-card__image" src={post.image} alt={post.title} loading="lazy" />
              ) : null}
            </div>
            <h2 className="news-card__title">{post.title}</h2>
            <p className="news-card__text">{post.body}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
