import { usePosts } from "../../context/postcontext";
import PostCard from "./postcard";

const PostList = () => {
  const { posts, currentPage, postsPerPage } = usePosts();

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

  return (
    <div className="grid">
      {currentPosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default PostList;