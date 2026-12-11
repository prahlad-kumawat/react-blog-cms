
import { useEffect, useState } from "react";
import API from "../services/api";

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await API.get("/posts");
        setPosts(response.data);
      } catch (error) {
        setError("Unable to load blog posts.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <h2>Loading posts...</h2>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Latest Blog Posts</h1>

      {posts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        posts.map((post) => (
          <article key={post._id}>
            <h2>{post.title}</h2>
            <p>{post.content}</p>
            <span>{post.category}</span>
          </article>
        ))
      )}
    </div>
  );
}

export default Home;
