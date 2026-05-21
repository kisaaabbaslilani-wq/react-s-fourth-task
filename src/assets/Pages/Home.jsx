import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  deleteDoc,
  doc
} from "firebase/firestore";

import { db } from "./Firebase.config";
import { Link } from "react-router-dom";

function Home() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "blogs"),
      (snapshot) => {
        const blogData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));

        setBlogs(blogData);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "blogs", id));
      alert("Deleted");
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };

  return (
    <div className="container">
      <div className="top">
        <h1>All Blogs</h1>

        <Link to="/create">
          <button>Create Blog</button>
        </Link>
      </div>

      <div className="blog-container">
        {blogs.map((blog) => (
          <div className="card" key={blog.id}>
            <h2>{blog.title}</h2>

            <p>{blog.description}</p>

            <h4>{blog.author}</h4>

            <small>
              {blog.createdAt?.toDate().toLocaleString()}
            </small>

            <div className="btns">
              <Link to={`/edit/${blog.id}`}>
                <button>Edit</button>
              </Link>

              <button onClick={() => handleDelete(blog.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;