import { Children, createContext,useContext,useState } from "react";
const ImageContext=createContext();
export const ImageProvider=({children})=>{
    const [favorites,setFavorites]=useState([]);
    return(
        <ImageContext.Provider value={{favorites,setFavorites}}>
            {children}

        </ImageContext.Provider>
    );
};

export const useImageContext=()=>useContext(ImageContext);
