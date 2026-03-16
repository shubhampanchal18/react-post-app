import { PostProvider, usePosts } from "../context/postcontext";
import PostList from "./components/postlist";
import Pagination from "./components/pagination";
import "./styles.css";

const Content = () => {
  const { loading } = usePosts();

  if (loading) return <h1 className="loading">Loading...</h1>;

  return (
    <>
      <PostList />
      <Pagination />
    </>
  );
};

function App() {
  return (
    <PostProvider>
      <div className="container">
        <h1>Posts</h1>
        <Content />
      </div>
    </PostProvider>
  );
}

export default App;