import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Posts() {
  const { user, darkMode } = useContext(AuthContext);

  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "First post on app",
      content: "This is my first post on this app",
    },
    {
      id: 2,
      title: "Second post",
      content: "My name is Will",
    },
  ]);

  const [comments, setComments] = useState({});
  const [commentInput, setCommentInput] = useState("");

  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  // CREATE POST
  const handleAddPost = () => {
    if (!newTitle.trim() || !newContent.trim()) return;

    const newPost = {
      id: Date.now(),
      title: newTitle,
      content: newContent,
    };

    setPosts([newPost, ...posts]);
    setNewTitle("");
    setNewContent("");
  };

  const handleComment = (postId) => {
    if (!commentInput.trim()) return;

    const newComment = {
      username: user.username,
      text: commentInput,
    };

    setComments((prev) => {
      const postComments = prev[postId] || [];
      return {
        ...prev,
        [postId]: [newComment, ...postComments],
      };
    });

    setCommentInput("");
  };

  return (
    <div
      style={{
        ...styles.wrapper,
        background: darkMode ? "#0f172a" : "#f8fafc",
        color: darkMode ? "white" : "black",
      }}
    >
      <div style={styles.container}>
        <h1 style={styles.title}>Blog Posts</h1>

        {user && (
          <div
            style={{
              ...styles.createBox,
              background: darkMode ? "#1e293b" : "white",
              color: darkMode ? "white" : "black",
            }}
          >
            <h3>Create New Post</h3>

            <input
              placeholder="Post title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              style={{
                ...styles.input,
                background: darkMode ? "#0f172a" : "white",
                color: darkMode ? "white" : "black",
                border: "1px solid #555",
              }}
            />

            <textarea
              placeholder="Post content"
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              style={{
                ...styles.textarea,
                background: darkMode ? "#0f172a" : "white",
                color: darkMode ? "white" : "black",
                border: "1px solid #555",
              }}
            />

            <button onClick={handleAddPost} style={styles.button}>
              Add Post
            </button>
          </div>
        )}

        {!user && (
          <p style={styles.loginMsg}>
            Log in to create new blog posts.
          </p>
        )}

        {posts.map((post) => (
          <div
            key={post.id}
            style={{
              ...styles.postCard,
              background: darkMode ? "#1e293b" : "white",
              color: darkMode ? "white" : "black",
            }}
          >
            <h2>{post.title}</h2>
            <p>{post.content}</p>

            <hr />

            <h4>Comments</h4>

            {user ? (
              <>
                <textarea
                  placeholder="Write a comment..."
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  style={{
                    ...styles.textarea,
                    background: darkMode ? "#0f172a" : "white",
                    color: darkMode ? "white" : "black",
                    border: "1px solid #555",
                  }}
                />

                <button
                  style={styles.button}
                  onClick={() => handleComment(post.id)}
                >
                  Post Comment
                </button>
              </>
            ) : (
              <p style={styles.loginMsg}>
                Please log in to comment.
              </p>
            )}

            <div style={{ marginTop: "10px" }}>
              {(comments[post.id] || []).map((c, index) => (
                <div key={index} style={styles.comment}>
                  <strong>{c.username}</strong>: {c.text}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    padding: "30px 10px",
    transition: "0.3s",
  },

  container: {
    maxWidth: "750px",
    margin: "0 auto",
  },

  title: {
    fontSize: "2rem",
    marginBottom: "20px",
  },

  createBox: {
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.08)",
  },

  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
    borderRadius: "6px",
  },

  textarea: {
    width: "100%",
    height: "70px",
    padding: "8px",
    marginBottom: "10px",
    borderRadius: "6px",
  },

  button: {
    padding: "8px 12px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  postCard: {
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.08)",
  },

  comment: {
    padding: "6px",
    borderBottom: "1px solid #333",
  },

  loginMsg: {
    color: "#ef4444",
    fontWeight: "500",
    marginBottom: "15px",
  },
};