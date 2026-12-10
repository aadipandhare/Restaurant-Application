import axios from 'axios'

// const STRAPI = import.meta.env.VITE_STRAPI_URL

const api = axios.create({
    baseURL: import.meta.env.VITE_STRAPI_URL + '/api',
    timeout:10000,
    headers:{
        "Content-type": "application/json"
    }
})

export default api;