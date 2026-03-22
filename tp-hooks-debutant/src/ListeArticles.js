import useFetch from './useFetch';

function ListeArticles() {
  const { data, chargement, erreur } = useFetch(
    'https://jsonplaceholder.typicode.com/posts'
  );

  if (chargement) return <p>Chargement en cours...</p>;
  if (erreur) return <p>Erreur : {erreur.message}</p>;

  return (
    <div className="articles">
      {data &&
        data.slice(0, 6).map((article) => (
          <div key={article.id} className="article-card">
            <h4> Article {article.id}</h4>
            <p>{article.title.slice(0, 40)}...</p>
          </div>
        ))}
    </div>
  );
}

export default ListeArticles;