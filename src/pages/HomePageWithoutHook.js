

// ====== pages/HomePage.js ======
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, fetchPosts } from "../slices/multiApiSlice";
import { useEffect, useRef } from "react";


export default function HomePageWithoutHook() {
    const dispatch = useDispatch();
    const { users,posts, loading } = useSelector(
        (state) => state.multiApi
    );

    const usersRequestRef = useRef(null);
    const postsRequestRef = useRef(null);

    // ================ Fetch Users with Abort ================
    const runUsersAPI = () => {
        if (usersRequestRef.current?.abort) {
            usersRequestRef.current.abort();
        }

        const promise = dispatch(fetchUsers());
        usersRequestRef.current = promise;

        promise.finally(() => {
            if (usersRequestRef.current === promise) usersRequestRef.current = null;
        });
    };
    // ================ Fetch Posts with Abort ================
    const runPostsAPI = () => {
        if (postsRequestRef.current?.abort) {
            postsRequestRef.current.abort();
        }

        const promise = dispatch(fetchPosts());
        postsRequestRef.current = promise;

        promise.finally(() => {
            if (postsRequestRef.current === promise) postsRequestRef.current = null;
        });
    };

    // ================ Auto-run both APIs on mount ================
    useEffect(() => {
        runUsersAPI();
        runPostsAPI();

        return () => {
            usersRequestRef.current?.abort?.();
            postsRequestRef.current?.abort?.();
        };
    }, []);


    return (
        <div>
            <h1 className="text-xl font-bold mb-2">Home Page (Multi API)</h1>
            <div className="mb-4 space-x-2">
                <button onClick={runUsersAPI}>Fetch Users</button>
            </div>
            <h2 className="font-semibold">Users</h2>
            {loading.fetchUsers ? <p>Loading Users...</p> : users.map((u) => <p key={u.id}>{u.name}</p>)}

            <div className="mb-4 space-x-2">
                <button onClick={runPostsAPI}>Fetch posts</button>
            </div>
            <h2 className="font-semibold mt-4">Posts</h2>
            {loading.fetchPosts ? <p>Loading Posts...</p> : posts.map((p) => <p key={p.id}>{p.title}</p>)}

        </div>
    );
}