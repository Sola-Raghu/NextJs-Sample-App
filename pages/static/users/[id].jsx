const UserPage = (props) => {
    console.log('Props from Static:', props.data);
    return (
        <div>
            <h1>Profile page of {props.data.firstName} {props.data.lastName}</h1>
        </div>
    );
};

export const getStaticPaths = async () => {
    const data = await (await fetch('https://dummyjson.com/users')).json();
    const paths = data.users.map((user) => ({ params: { id: `${user.id}` } }));
    return {
        paths,
        fallback: false,
    };
}

export const getStaticProps = async (context) => {
    const id = context.params.id;
    const data = await (await fetch(`https://dummyjson.com/users/${id}`)).json();
    return {
        props: {
            data
        }
    };
};
export default UserPage;