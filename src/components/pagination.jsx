import { usePosts } from "../../context/postcontext";

const Pagination = () => {
    const { posts, postsPerPage, currentPage, setCurrentPage } = usePosts();
    const totalPages = Math.ceil(posts.length / postsPerPage);
    const pages = [...Array(totalPages).keys()].map(num => num + 1);

    return (
        <div className="pagination">
            <button onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}>
                Prev
            </button>

            {pages.map(page => (
                <button
                    key={page}
                    className={page === currentPage ? "active" : ""}
                    onClick={() => setCurrentPage(page)}
                >
                    {page}
                </button>
            ))}

            <button onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}>
                Next
            </button>
        </div>
    );
};

export default Pagination;