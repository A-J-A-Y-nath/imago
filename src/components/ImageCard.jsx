import { useImageContext } from "../context/ImageContext";
import "../css/imagecard.css"
function ImageCard({image}){
    const {favorites,setFavorites}=useImageContext();
    const isFav=favorites.find((item)=>item.id===image.id);

    const toggleFav=()=>{
        if(isFav){
            setFavorites(favorites.filter((item)=>item.id!==image.id))
        }
        else{
            setFavorites([...favorites,image]);
        }
    }
    return(
        <div className="card">
            <img src={image.urls.regular} alt={image.alt_description} />
            <br />
            {image.slug.split("-").slice(0,-1).join(" ")}
            <button onClick={toggleFav}>
                {isFav?"❤️":"🤍"}
            </button>
            
        </div>
    )
}

export default ImageCard;