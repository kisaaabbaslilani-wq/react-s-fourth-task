import { useEffect, useState } from "react";
import {
  doc,
  getDoc,
  updateDoc
} from "firebase/firestore";

import { db } from "./Firebase.config";
import { useNavigate, useParams } from "react-router-dom";

function EditBlog() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [author, setAuthor] = useState("");

  useEffect(() => {
    const getBlog = async () => {
      const docRef = doc(db, "blogs", id);

      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();

        setTitle(data.title);
        setDescription(data.description);
        setAuthor(data.author);
      }
    };

    getBlog();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const blogRef = doc(db, "blogs", id);

      await updateDoc(blogRef, {
        title,
        description,
        author
      });

      alert("Updated");

      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Update failed");
    }
  };

  return (
    <div className="container">
      <h1>Edit Blog</h1>

      <form onSubmit={handleUpdate}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default EditBlog;