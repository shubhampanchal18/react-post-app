import { usePosts } from "../../context/postcontext";

const PostCard = ({ post }) => {
  const { deletePost } = usePosts();

  return (
    <div className="card">
        <button className="delete" onClick={() => deletePost(post.id)}>
            x
        </button>
        <h3>{post.title}</h3>
        <p>{post.body}</p>

        <img src={`https://picsum.photos/300/200?random=${post.id}`} alt="Post" />
    </div>
    );
};

export default PostCard;