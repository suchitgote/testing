import { useDispatch, useSelector } from "react-redux";
import { createUser, fetchPosts } from "../slices/multiApiSlice";
import { useEffect } from "react";
import useAbortableDispatch from "../hooks/useAbortableDispatch";

// ====== pages/DetailsPage.js ======
export default function DetailsPage() {
    const dispatch = useDispatch();
    const postsApi = useAbortableDispatch(fetchPosts);
    const createUserApi = useAbortableDispatch(createUser);

    const { posts, loading, error } = useSelector(
        (state) => state.multiApi
    );

    // Auto-run both APIs
    useEffect(() => {
        postsApi.run();
        createUserApi.run({
            name: "Suchit",
            email: "test@mail.com"
        });

    }, []);

    return (
        <div  style={{marginLeft:'50px' }} >
            <button onClick={postsApi.run}>Fetch Posts</button>
            {error.fetchPosts ? <p className="text-red-500">Error fetching Posts.</p> :
                loading.fetchPosts
                    ? <p>Loading Posts...</p>
                    : posts.map((p) => <p key={p.id}>{p.title}</p>)
            }
        </div>
    );
}