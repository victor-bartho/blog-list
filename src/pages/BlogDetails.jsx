import { useParams, useNavigate } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";

function BlogDetails() {
  const { id } = useParams();
  const url = "http://localhost:8000/blogs/" + id;
  const { data: blog, loading, error } = useFetch(url);
  const navigate = useNavigate();

  async function handleDelete() {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;
    try {
      const response = await fetch(url, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error();
      }
      console.log(`blog ${blog.title} successfuly deleted`);
      navigate("/");
    } catch (e) {
      console.log(e.message);
    }
  }
  return (
    <div className="blog-details">
      {loading && <div>Loading...</div>}
      {error && <div>Error, could nor fetch data</div>}
      {blog && (
        <article>
          <h2>{blog.title}</h2>
          <p>Written by {blog.author}</p>
          <div>{blog.body}</div>
          <button onClick={() => handleDelete()}>Delete</button>
        </article>
      )}
    </div>
  );
}

export default BlogDetails;
