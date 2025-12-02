import LoadingSpinner from '../components/LoadingSpinner';
import { usePosts } from '../hooks/usePosts';

function News() {
  const { data: posts = [], isLoading, isError, error, isFetching } = usePosts();

  return (
    <main className="main">
      <section className="section">
        <h1 className="section-title">Новости бренда</h1>

        {isLoading && <LoadingSpinner />}

        {isError && (
          <p className="posts-error">
            {error?.message || 'Не удалось загрузить новости'}
          </p>
        )}

        {!isLoading && !isError && (
          <>
            {isFetching && (
              <p className="posts-status">Обновление новостей...</p>
            )}

            <ul className="posts-list">
              {posts.map((post) => (
                <li key={post.id} className="posts-item">
                  <h3 className="posts-item-title">{post.title}</h3>
                  <p className="posts-item-body">{post.body}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </main>
  );
}

export default News;
