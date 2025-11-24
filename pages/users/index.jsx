import Link from "next/link";
import { useEffect, useState } from "react";
import useSWR from "swr";

const fetcher = (...args) => fetch(...args).then(res => res.json());

const UserPage = () => {
    const {data: users, error} = useSWR('https://dummyjson.com/users', fetcher);
    // const [users, setUsers] = useState([]);
    // console.log('users', users);
    // useEffect(() => {
    //     async function fetchUsers() {
    //         const data = await fetch('https://dummyjson.com/users');
    //         setUsers(await data.json());
    //     }
    //     fetchUsers();
    // }, []);
    if (error) return <div>Failed to load users</div>;
    if (!users) return <div>Loading...</div>;
    return (
        <div>
            <h1>Users</h1>
            {
                users && users.users && users?.users?.map((user) =>
                    <Link href={`/users/${user.id}`} key={user.id}>
                        <div>{user.firstName} {user.lastName}</div>
                    </Link>
                )
            }
        </div>
    );
}

export default UserPage;