import { Link } from "react-router-dom";
import { useState } from "react";

function CreateNewBlog() {
  const [blogName, setBlogName] = useState("");
  const [blogBody, setBlogBody] = useState("");
  const [blogAuthor, setBlogAuthor] = useState("");
  const isInvalid = !blogAuthor || !blogName || !blogBody;
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [finished, setFinished] = useState(false);

  const handleSubmit = () => {
    const postData = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:8000/blogs/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: blogName,
            body: blogBody,
            author: blogAuthor,
          }),
        });
        if (!response.ok) {
          throw new Error(
            `could not post data: ${response.status} - ${response.statusText}`,
          );
        } else {
          setSuccess(true);
        }
      } catch (e) {
        console.log(e.message);
        setError(true);
      } finally {
        setLoading(false);
        setFinished(true);
      }
    };

    console.log("submited new blog");
    postData();
  };

  return (
    <div className="create">
      <h2>Create New Blog</h2>
      <form>
        <label> Blog Name:</label>
        <input
          value={blogName}
          onChange={(e) => setBlogName(e.target.value)}
          required
          type="text"
          disabled={finished}
        />
        <label> Blog body:</label>
        <textarea
          value={blogBody}
          onChange={(e) => setBlogBody(e.target.value)}
          required
          disabled={finished}
        ></textarea>
        <label> Blog author:</label>
        <select
          value={blogAuthor}
          onChange={(e) => setBlogAuthor(e.target.value)}
          disabled={finished}
        >
          <option value="" disabled>
            {" "}
            Select a value...
          </option>
          <option value="Ariana Grande">Ariana Grande</option>
          <option value="Olivia Dean">Olivia Dean</option>
        </select>
      </form>
      {error && (
        <>
          <p> Error trying do add a new blog.</p>

          <Link to={"/"}>
            <button>Go back to Home</button>
          </Link>

          <button onClick={() => window.location.reload()}>Try again</button>
        </>
      )}
      {success && (
        <>
          <p> New blog added! </p>
          <Link to={"/"}>
            <button>Go back to Home</button>
          </Link>
        </>
      )}
      {!error && !success && (
        <>
          <button
            disabled={isInvalid || loading}
            onClick={() => handleSubmit()}
          >
            {loading ? "adding new blog..." : "add"}
          </button>
          {isInvalid && (
            <p style={{ color: "grey" }}>
              {" "}
              Fill all fields to submit a new blog{" "}
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default CreateNewBlog;
