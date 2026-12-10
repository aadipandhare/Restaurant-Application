
import api from "../api/axios";

export const getMenuItems = async () => {
  const response = await api.get("/menu-items", {
    params: {
      populate: "image,menu_category",
      sort: "displayOrder:asc",
      "pagination[pageSize]": 100,
    },
  });

  return response.data.data || [];
};


export const getMenuCategories = async () =>{
    const response = await api.get("/menu-category",{
        params: {
            populate: "menu_category",
            sort: "diplayOrder:asc"
        },
    })

    return response.data.data || [];
};



export const getMediaUrl = (media)=>{

    if(!media) return "";

    const url = typeof media === "string" ? media : media.url;

    if(!url) return "";

    if (url.startsWith("http://") || url.startsWith("https://")) {
        return url;
   }

    const baseUrl = import.meta.env.VITE_STRAPI_URL?.replace(/\/$/, "");

    return `${baseUrl}${url}`
}



