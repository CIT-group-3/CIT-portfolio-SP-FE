import { useParams } from "react-router";

function PersonPage() {
    const { id } = useParams();

    return (
        <>
            <h1>Person page</h1>
            <h1>person {id}</h1>
        </>
    )
}

export default PersonPage
