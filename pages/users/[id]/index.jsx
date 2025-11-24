import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import useSWR from "swr";

const fetcher = (...args) => fetch(...args).then(res => res.json());

const UserInfoPage = () => {
    const router = useRouter();
    const {data: userInfo, error} = useSWR('https://dummyjson.com/users/' + router.query.id, fetcher);
    console.log('data', userInfo);
    // const [userInfo, setUserInfo] = useState();
    // console.log('userInfo', userInfo);
    // useEffect(()=>{
    //     const id = router.query.id;
    //     async function fetchUserById(userId) {
    //         const data = await fetch(`https://dummyjson.com/users/${userId}`);
    //         const user = await data.json();
    //         setUserInfo(user);
    //     }
    //     fetchUserById(id);
    // }, [router.query.id]);
    return (
        <div>
            <h1>{userInfo?.firstName} {userInfo?.lastName}</h1>
            <p>Email: {userInfo?.email}</p>
        </div>
    );
}

export default UserInfoPage;