import ImageCard from '../components/ImageCard'
import { useEffect, useState } from 'react';
import { searchImages } from '../services/api';
import SearchBar from '../components/SearchBar';
import "../css/Home.css"

function Home(){

    const [images, setImages] = useState([]);
    const [page, setPage] = useState(1);
    const [query, setQuery] = useState("thor"); // default
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchImages(query, page);
    }, [page]); // 👈 runs when page changes

    const fetchImages = async (searchQuery, pageNumber = 1) => {
        if (loading) return;

        setLoading(true);

        const data = await searchImages(searchQuery, pageNumber);

        // 🔥 append instead of replace
        setImages(prev => [...prev, ...data]);

        setLoading(false);
    };

    // 🔍 when user searches
    const handleSearch = (newQuery) => {
        setImages([]);        // clear old images
        setPage(1);           // reset page
        setQuery(newQuery);   // update query
        fetchImages(newQuery, 1);
    };

    return(
        <div className='container'>
            <h1>Home🏠</h1>

            <SearchBar onSearch={handleSearch}/>

            <div className="gallery">
                {
                    images.map((img) => (
                        <ImageCard key={img.id} image={img}/>
                    ))
                }
            </div>

            {/* 👇 Load More Button */}
            <button onClick={() => setPage(prev => prev + 1)}>
                Load More
            </button>

        </div>
    )
}

export default Home