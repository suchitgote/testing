import { useSelector } from "react-redux";
import useAbortableDispatch from "../hooks/useAbortableDispatch";
import { fetchUsers, fetchPosts, createUser } from "../slices/multiApiSlice";
import { useEffect } from "react";

export default function HomePage() {
    const { users, posts, loading, error } = useSelector(
        (state) => state.multiApi
    );
    const usersApi = useAbortableDispatch(fetchUsers);
    const postsApi = useAbortableDispatch(fetchPosts);
    const createUserApi = useAbortableDispatch(createUser);

    // Auto-run both APIs
    useEffect(() => {
        usersApi.run();
        postsApi.run();
    }, []);

    const handleCreateUser = () => {
        createUserApi.run({
            name: "Suchit",
            email: "test@mail.com"
        });
    }

    return (
        <div style={{marginLeft:'50px' }} >
            <h1 className="text-xl font-bold mb-2">Home Page (Multi API)</h1>


            <button onClick={usersApi.run}>Fetch Users</button>
            <button onClick={usersApi.abort}>cancel Fetch Users</button>
            <button onClick={handleCreateUser}>add Users</button>
            {loading.fetchUsers ? <p>Loading Users...</p> :
                error.fetchUsers
                    ? <p className="text-red-500">Error fetching users.</p>
                    : users.map((u) => <p key={u.id}>{u.name}</p>)
            }



            <button onClick={postsApi.run}>Fetch Posts</button>
            {loading.fetchPosts ? <p>Loading Users...</p> :
                error.fetchPosts
                    ? <p className="text-red-500">Error fetching posts.</p>
                    : posts.map((p) => <p key={p.id}>{p.title}</p>)
            }
        </div>
    );
}
