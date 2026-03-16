import { createContext, useContext, useEffect, useState, use} from "react";
import axios from "axios";

const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 6;

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await axios.get("https://jsonplaceholder.typicode.com/posts");

      setTimeout(() => {
        setPosts(res.data);
        setLoading(false);
      }, 5000);
    };

    fetchPosts();
  }, []);

  const deletePost = (id) => {
    setPosts((prev) => prev.filter(post => post.id !== id));
  };

  return (
    <PostContext.Provider
     value={{ posts, loading, currentPage,setCurrentPage, deletePost, postsPerPage }}>
        {children}
    </PostContext.Provider>
  );
};

export const usePosts = () => useContext(PostContext);

