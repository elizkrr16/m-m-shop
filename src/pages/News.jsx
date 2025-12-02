// src/pages/News.jsx
import React from "react";
import { usePosts } from "../hooks/usePosts";

export default function News() {
  const { data: posts = [], isLoading, isError } = usePosts();

  if (isLoading) {
    return (
      <main className="page news-page">
        <p>Загрузка новостей...</p>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="page news-page">
        <p>Не удалось загрузить новости.</p>
      </main>
    );
  }

  return (
    <main className="page news-page">
      <h1 className="page__title">Новости</h1>

      <div className="news-grid">
        {posts.map((post) => (
          <article key={post.id} className="news-card">
            <div className="news-card__image-wrapper">
              <img
                className="news-card__image"
                src={`https://picsum.photos/seed/mm-news-${post.id}/600/400`}
                alt={post.title}
              />
            </div>
            <h2 className="news-card__title">{post.title}</h2>
            <p className="news-card__text">{post.body}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
