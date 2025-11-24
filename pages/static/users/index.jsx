const UserPage = (props) => {
    return (
        <div>
            <h1>User Page (SSG)</h1>
            {
                props.data && props.data.users && props.data.users.map((user) =>
                    <li key={user.id}>{user.firstName} {user.lastName}</li>
                )
            }
        </div>
    );
};

export const getStaticProps = async () => {
    console.log('A Task is going on in Server');
    const data = await (await fetch('https://dummyjson.com/users')).json();
    return {
        props: {
            data
        },
    };
};

export default UserPage;