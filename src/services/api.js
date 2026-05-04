const BASE_URL="https://api.unsplash.com/search/photos";
const ACCESS_KEY=import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
export const searchImages=async(query,page=1)=>{
    const response=await fetch(
        `${BASE_URL}?query=${query}&page=${page}&per_page=30&client_id=${ACCESS_KEY}`
    );
    const data= await response.json();
    return data.results;
}