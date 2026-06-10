import { Link } from "react-router-dom"

export function Home(){
    return(
    <>
        <h1>Home page</h1>
        <Link to='/'>Home</Link>
        <Link to='/signin'>Sing In</Link>
    </>
    )
}