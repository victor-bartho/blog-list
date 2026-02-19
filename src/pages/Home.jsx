import BlogList from "../components/BlogList";
import useFetch from "../hooks/useFetch";

function Home() {
  const {
    data: blogs,
    loading,
    error,
  } = useFetch("http://localhost:8000/blogs/");

  return (
    <div className="Home">
      {loading && <div className="loading">Loading info...</div>}
      {error && (
        <div className="error">
          Oops, something went wrong, try refreshing or contacting support.
        </div>
      )}
      {blogs && (
        <div>
          <BlogList blogs={blogs} listTitle="All Blogs" />
          <BlogList
            blogs={blogs.filter((blog) => blog.author === "Olivia Rodrigo")}
            listTitle="Olivia Rodrigo Blogs"
          />
        </div>
      )}
    </div>
  );
}

export default Home;
