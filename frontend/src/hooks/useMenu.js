
import { useCallback, useEffect, useState } from "react";
import { getMenuItems } from "../services/menuService";

const useMenu = () => {
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);

  console.log("menu items",menuItems)

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMenu = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const menuItems = await getMenuItems();

      // Only show available items
      const availableItems = menuItems.filter(
        (item) => item.isAvailble === true
      );

    //   console.log("Avalible items",availableItems)
      setMenuItems(availableItems);

      // Extract unique categories from menu items
      const categoryMap = new Map();

      availableItems.forEach((item) => {
        const category = item.menu_category;

        if (category && !categoryMap.has(category.documentId)) {
          categoryMap.set(category.documentId, category);
        }
      });

      const uniqueCategories = Array.from(
        categoryMap.values()
      ).sort(
        (a, b) => a.displayOrder - b.displayOrder
      );

      setCategories(uniqueCategories);

    } catch (err) {
      console.error("Menu API error:", err);

      setError("Unable to load our menu. Please try again.");

    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMenu();
  }, [fetchMenu]);

  console.log("MENU ITEMS:", menuItems);
console.log("FIRST ITEM:", menuItems[0]);
  return {
    categories,
    menuItems,
    loading,
    error,
    refetch: fetchMenu,
  };
  
};

export default useMenu;


































// import {useState, useEffect} from 'react'
// import {getMenuCategories, getMenuItems, getMediaUrl} from './../services/menuService';



// const useMenu = ()=>{

//     const [categories,setCategories] = useState();
//     const [menuItems, setMenuItems] = useState();

//     const [loading,setLoading] = useState(true)
//     const [error, setError] = useState(null);

//     useEffect(()=>{

//         const fetchMenu = async ()=>{
//             try {
//                 setLoading(true)
//                 setError(null)

//                 const [categoryData,itemData] = await Promise.all([
//                     getMenuCategories(),
//                     getMenuItems()
//                 ])

//                 setCategories(categoryData)
//                 setMenuItems(itemData)

//             } catch (err) {
//                 console.error("Menu API Error",err);

//                 setError("Unable to load menu,Please try again")
                
//             }finally{
//                 setLoading(false);
//             }
//         }



//         fetchMenu();
//     },[fetchMenu()]);


//     return{
//         categories,
//         menuItems,
//         loading,
//         error,
//     }
// }

// export default useMenu;