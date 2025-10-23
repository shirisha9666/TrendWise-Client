import { useNavigate } from "react-router-dom"

const PagenotFound=()=>{
    const navigate=useNavigate()
    return(
        <>
        <h1>404 Page not found</h1>
        <button onClick={()=>navigate("/login")}>Login</button>
        </>
    )
}

export default PagenotFound