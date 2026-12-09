import { Link } from "react-router-dom";

function Navigation() {
    return (
        <>
            <nav>
                <Link to="/"><button>Home</button></Link>
                <Link to="/create-exercise"><button>Create</button></Link>
            </nav>
        </>
    );
}

export default Navigation;