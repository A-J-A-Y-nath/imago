import { useImageContext } from "../context/ImageContext"
import ImageCard from "../components/ImageCard"
import "../css/favorites.css"
function Favorites(){
    const {favorites}=useImageContext();
    return(
        <>
        <div className="container">

        <h1>Favorites⭐</h1>
        {
            favorites.map((img)=>(
                <ImageCard key={img.id} image={img}/>
            ))
        }
        </div>
        </>
    )
}

export default Favorites