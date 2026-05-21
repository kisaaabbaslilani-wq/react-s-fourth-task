import { useState } from "react";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db } from "./Firebase.config";
import { useNavigate } from "react-router-dom";

function CreateBlog() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [author, setAuthor] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description || !author) {
      alert("All fields required");
      return;
    }

    try {
      await addDoc(collection(db, "blogs"), {
        title,
        description,
        author,
        createdAt: Timestamp.now()
      });

      alert("Blog Created");

      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Error creating blog");
    }
  };

  return (
    <div className="container">
      <h1>Create Blog</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <button type="submit">Create</button>
      </form>
    </div>
  );
}

export default CreateBlog;