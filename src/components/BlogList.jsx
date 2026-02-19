import { Link } from "react-router-dom";
function BlogList({ blogs, listTitle }) {
  return (
    <div className="blog-list">
      <h2>{listTitle}</h2>
      {blogs.map((blog) => (
        <Link to={"/blogs/" + blog.id} key={blog.id}>
          <div className="blog-preview">
            <h3>{blog.title}</h3>
            <p>Written by {blog.author}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default BlogList;
