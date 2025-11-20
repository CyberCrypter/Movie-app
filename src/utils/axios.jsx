import axios from "axios";

const instance = axios.create({
    baseURL: "https://api.themoviedb.org/3/",
    headers: {
        accept: "application/json",
        Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxN2NhOGIzYWU4ZmFhYzQzNjZkMDNkZjQzNmRiMWUxZCIsIm5iZiI6MTc2MzYxMjg0MS44NDUsInN1YiI6IjY5MWU5OGE5MTdjNGM1YjgxZmViNjU4YyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.eipZp91BAFPcXpdbufRiawm0-AooBMthJwUIzEC3kDw"
    }
})

export default instance;