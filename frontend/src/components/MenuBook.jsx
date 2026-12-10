import React, {
  forwardRef,
  useEffect,
  useRef,
  useState,
  useMemo
} from "react";

import HTMLFlipBook from "react-pageflip";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "./menu-book.css";

// Sample menu data
// const menuPages = [
//   {
//     pageNumber: "01",
//     heading: "Our Specialties",
//     subtitle: "The flavours of Maharashtra",
//     items: [
//       {
//         name: "Puran Poli",
//         description: "Traditional sweet flatbread with jaggery and lentils",
//         price: "₹120",
//         image:
//           "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600",
//         tag: "Traditional",
//       },
      

//start
import useMenu from '../hooks/useMenu.js'
import { getMediaUrl } from './../services/menuService';



// Each page must forward its ref to the root element
const BookPage = forwardRef(({ children, pageNumber }, ref) => {
  return (
    <div className="menu-page" ref={ref}>
      <div className="menu-page-inner">
        <div className="menu-page-ornament menu-page-ornament-top" />

        <div className="menu-page-content">{children}</div>

        <div className="menu-page-footer">
          <span className="menu-page-line" />
          <span className="menu-page-number">{pageNumber}</span>
          <span className="menu-page-line" />
        </div>

        <div className="menu-page-ornament menu-page-ornament-bottom" />
      </div>
    </div>
  );
});

BookPage.displayName = "BookPage";

function MenuContentPage({ page }) {
  return (
    <>
      <div className="menu-page-heading">
        <span className="menu-heading-decoration">✦</span>
        <h2>{page.heading}</h2>
        <span className="menu-heading-decoration">✦</span>
      </div>

      <p className="menu-page-subtitle">{page.subtitle}</p>

      <div className="menu-items">
        {page.items.map((item) => {

          const imageUrl = getMediaUrl(item.image?.url);

          
          return(
              <article className="menu-item" key={item.documentId}>
            <div className="menu-item-image-wrap">

            {imageUrl && (

              <img
                src={imageUrl}
                alt={item.name}
                className="menu-item-image"
                loading="lazy"
              />

            )}
              
            </div>

            <div className="menu-item-details">
              <div className="menu-item-title-row">
                <h3>{item.name}</h3>
                <span className="menu-item-dots" />
                <strong>₹{item.price}</strong>
              </div>

              <p>{item.description}</p>

              {item.isFetured && (
                <span className="menu-item-tag">Featured</span>
              )}
            </div>
          </article>
          )
          
        })}
      </div>
    </>
  );
}




// GENERATE MENU PAGES FROM STRAPI DATA

const ITEMS_PER_PAGE = 3;

const generateMenuPages = (categories, menuItems) => {
  const pages = [];

  categories.forEach((category) => {

    const categoryItems = menuItems.filter(
      (item) =>
        item.menu_category?.documentId === category.documentId
    );

    if (categoryItems.length === 0) return;

    for (
      let i = 0;
      i < categoryItems.length;
      i += ITEMS_PER_PAGE
    ) {
      const items = categoryItems.slice(
        i,
        i + ITEMS_PER_PAGE
      );

      pages.push({
        id: `${category.documentId}-${i}`,

        heading:
          i === 0
            ? category.name
            : `${category.name} (Continued)`,

        subtitle:
          category.description ||
          "The flavours of Maharashtra",

        items,
      });
    }
  });

  return pages;
};






// const ITEM_PER_PAGE = 3;

// const generateMenuPages = (categories=[],menuItems=[]) =>{

//   console.log(categories,menuItems)
//   const pages = [];


//   categories.forEach((category)=>{

//     const categoryItems = menuItems.filter((item)=>{
//         item.menu_category?.documentId === category.documentId
//       });

//       console.log(
//       `Category: ${category.name}`,
//       "Matched items:",
//       categoryItems
//     );

//       if(categoryItems.length === 0){
//         return;
//       }



//       for(let i=0; i < categoryItems.length; i += ITEM_PER_PAGE){

//         const items = categoryItems.slice(
//           i,
//           i + ITEM_PER_PAGE
//         );

//          const isContinuation = i > 0;

//       pages.push({

//         id: `${category.documentId}-${i}`,

//         heading: isContinuation
//           ? `${category.name} (Continued)`
//           : category.name,

//         subtitle: category.description ||
//           "Freshly prepared, full of flavour",

//         items,

//       });
//       }
//     })

//     return pages;

// }





export default function MenuBook() {


  const {categories,menuItems,loading,error, refetch} = useMenu();

  // const [selectCategory,setSelectedCategory] = useState("all")


  const bookRef = useRef(null);

  const [page, setPage] = useState(0);
  const [dimensions, setDimensions] = useState({
    width: 470,
    height: 620,
    mobile: false,
  });


 // Generate pages dynamically
  const menuPages = useMemo(
    () => generateMenuPages(categories, menuItems),
    [categories, menuItems]
  );

  console.log(menuPages)


  useEffect(() => {
    const updateSize = () => {
      const mobile = window.innerWidth < 768;

      setDimensions({
        width: mobile ? 340 : 470,
        height: mobile ? 570 : 620,
        mobile,
      });
    };

    updateSize();

    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const nextPage = () => {
    bookRef.current?.pageFlip()?.flipNext();
  };

  const previousPage = () => {
    bookRef.current?.pageFlip()?.flipPrev();
  };

  const totalPages = menuPages.length + 2;
  const currentSpread = Math.floor(page / 2) + 1;



  // LOADING STATE
  if(loading){
    return(
        <section className="menu-book-section">
      <div className="menu-book-intro">
        <span className="menu-book-eyebrow">A taste of tradition</span>
        <h1>Our Menu</h1>
        <p>Discover the flavours and stories behind every dish.</p>
      </div>


      <div className='menu-book-loading'>
        Preparing our menu...
      </div>
      </section>
    )
  };



  //ERROR STATE
   if(error){
    return(
        <section className="menu-book-section">
      <div className="menu-book-intro">
        <h1>Our Menu</h1>
      </div>


      <div className='menu-book-error'>
        <p>{error}</p>

        <button onClick={refetch}>
          Try Again
        </button>
      </div>
      </section>
    )
  };



  //EMPTY MENU STATE
    if(menuPages.length === 0 ){
    return(
      <section className="menu-book-section">
      <div className="menu-book-intro">
        <h1>Our Menu</h1>
      </div>


      <div className='menu-book-loading'>
        <p> Our menu is being updated. Please visit again soon.</p>
      </div>
      </section>
    )
  };




  return (
    <section className="menu-book-section">
      <div className="menu-book-intro">
        <span className="menu-book-eyebrow">A taste of tradition</span>
        <h1>Our Menu</h1>
        <p>Discover the flavours and stories behind every dish.</p>
      </div>

      <div className="menu-book-stage">
        <div className="menu-book-cover">
          <div className="menu-book-cover-inner">
            <HTMLFlipBook
              key={dimensions.mobile ? "mobile" : "desktop"}
              ref={bookRef}
              width={dimensions.width}
              height={dimensions.height}
              size="fixed"
              minWidth={dimensions.width}
              maxWidth={dimensions.width}
              minHeight={dimensions.height}
              maxHeight={dimensions.height}
              showCover={false}
              usePortrait={dimensions.mobile}
              startPage={0}
              drawShadow={true}
              flippingTime={900}
              maxShadowOpacity={0.45}
              mobileScrollSupport={true}
              onFlip={(event) => setPage(event.data)}
              className="menu-flip-book"
            >
              <BookPage pageNumber="01">
                <div className="menu-welcome-page">
                  <span className="menu-welcome-symbol">❧</span>
                  <p className="menu-welcome-kicker">SHIVJIMAYA</p>
                  <h2>A Taste of Maharashtra</h2>
                  <p>
                    Prepared with tradition, served with warmth.
                    Explore our selection of much-loved flavours.
                  </p>
                  <span className="menu-welcome-bottom">
                    Since 2012
                  </span>
                </div>
              </BookPage>

              {menuPages.map((menuPage,index) => (
                <BookPage
                  key={menuPage.id}
                  pageNumber={String(index+2).padStart(2,"0")}
                >
                  <MenuContentPage page={menuPage} />
                </BookPage>
              ))}

              <BookPage pageNumber={String(menuPages.length + 2).padStart(2,"0")}>
                <div className="menu-welcome-page">
                  <span className="menu-welcome-symbol">✦</span>
                  <h2>Thank You</h2>
                  <p>
                    Thank you for being a part of our story.
                    We look forward to welcoming you again.
                  </p>
                  <span className="menu-welcome-bottom">
                    SHIVJIMAYA
                  </span>
                </div>
              </BookPage>
            </HTMLFlipBook>
          </div>
        </div>
      </div>


    {/* BOOK CONTROLS */}

      <div className="menu-book-controls">
        <button
          type="button"
          className="menu-book-nav"
          onClick={previousPage}
          disabled={page === 0}
        >
          <ChevronLeft size={17} />
          Previous
        </button>

        <div className="menu-book-progress">
          <span className="menu-book-spread">
            {String(currentSpread).padStart(2, "0")}
          </span>
          <span className="menu-book-progress-line">
            <span
              style={{
                width: `${Math.min(
                  100,
                  ((page + 1) / totalPages) * 100
                )}%`,
              }}
            />
          </span>
          <span className="menu-book-total">
            {String(Math.ceil(totalPages / 2)).padStart(2, "0")}
          </span>
        </div>

        <button
          type="button"
          className="menu-book-nav"
          onClick={nextPage}
          disabled={page >= totalPages - 1}
        >
          Next
          <ChevronRight size={17} />
        </button>
      </div>
    </section>
  );
} 








































































































































//start

// // Sample menu data
// const menuPages = [
//   {
//     pageNumber: "01",
//     heading: "Our Specialties",
//     subtitle: "The flavours of Maharashtra",
//     items: [
//       {
//         name: "Puran Poli",
//         description: "Traditional sweet flatbread with jaggery and lentils",
//         price: "₹120",
//         image:
//           "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600",
//         tag: "Traditional",
//       },
//       {
//         name: "Misal Pav",
//         description: "Spicy sprouted curry served with fresh pav",
//         price: "₹160",
//         image:
//           "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
//         tag: "Popular",
//       },
//       {
//         name: "Vada Pav",
//         description: "Mumbai-style potato fritter in a soft bun",
//         price: "₹60",
//         image:
//           " ",
//         tag: "",
//       },
//     ],
//   },
//   {
//     pageNumber: "02",
//     heading: "From Our Kitchen",
//     subtitle: "Freshly prepared, full of flavour",
//     items: [
//       {
//         name: "Maharashtrian Thali",
//         description: "A traditional selection of seasonal dishes",
//         price: "₹280",
//         image:
//           "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600",
//         tag: "Chef's choice",
//       },
//       {
//         name: "Paneer Masala",
//         description: "Paneer cooked in a rich, aromatic gravy",
//         price: "₹240",
//         image:
//           "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
//         tag: "",
//       },
//       {
//         name: "Veg Kolhapuri",
//         description: "Mixed vegetables in a bold Kolhapuri masala",
//         price: "₹220",
//         image:
//           "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600",
//         tag: "Spicy",
//       },
//     ],
//   },
//   {
//     pageNumber: "03",
//     heading: "Breads & Rice",
//     subtitle: "The perfect companions",
//     items: [
//       {
//         name: "Butter Naan",
//         description: "Soft tandoor-baked naan finished with butter",
//         price: "₹65",
//         image:
//           "https://images.unsplash.com/photo-1600628422019-7f3a1b8a3b3a?w=600",
//         tag: "",
//       },
//       {
//         name: "Jeera Rice",
//         description: "Fragrant basmati rice tempered with cumin",
//         price: "₹150",
//         image:
//           "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
//         tag: "",
//       },
//       {
//         name: "Dal Khichdi",
//         description: "Comforting rice and lentils with gentle spices",
//         price: "₹180",
//         image:
//           "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
//         tag: "Comfort food",
//       },
//     ],
//   },
//   {
//     pageNumber: "04",
//     heading: "Something Sweet",
//     subtitle: "A little sweetness to finish",
//     items: [
//       {
//         name: "Gulab Jamun",
//         description: "Soft milk dumplings in cardamom sugar syrup",
//         price: "₹100",
//         image:
//           "https://images.unsplash.com/photo-1666190094762-5c7b9e6c4b8c?w=600",
//         tag: "Favourite",
//       },
//       {
//         name: "Shrikhand",
//         description: "Creamy strained yoghurt with saffron and cardamom",
//         price: "₹130",
//         image:
//           "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600",
//         tag: "",
//       },
//       {
//         name: "Mango Mastani",
//         description: "Rich mango milkshake topped with ice cream",
//         price: "₹180",
//         image:
//           "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600",
//         tag: "Seasonal",
//       },
//     ],
//   },
// ];

// // Each page must forward its ref to the root element
// const BookPage = forwardRef(({ children, pageNumber }, ref) => {
//   return (
//     <div className="menu-page" ref={ref}>
//       <div className="menu-page-inner">
//         <div className="menu-page-ornament menu-page-ornament-top" />

//         <div className="menu-page-content">{children}</div>

//         <div className="menu-page-footer">
//           <span className="menu-page-line" />
//           <span className="menu-page-number">{pageNumber}</span>
//           <span className="menu-page-line" />
//         </div>

//         <div className="menu-page-ornament menu-page-ornament-bottom" />
//       </div>
//     </div>
//   );
// });

// BookPage.displayName = "BookPage";

// function MenuContentPage({ page }) {
//   return (
//     <>
//       <div className="menu-page-heading">
//         <span className="menu-heading-decoration">✦</span>
//         <h2>{page.heading}</h2>
//         <span className="menu-heading-decoration">✦</span>
//       </div>

//       <p className="menu-page-subtitle">{page.subtitle}</p>

//       <div className="menu-items">
//         {page.items.map((item) => (
//           <article className="menu-item" key={item.name}>
//             <div className="menu-item-image-wrap">
//               <img
//                 src={item.image}
//                 alt={item.name}
//                 className="menu-item-image"
//                 loading="lazy"
//               />
//             </div>

//             <div className="menu-item-details">
//               <div className="menu-item-title-row">
//                 <h3>{item.name}</h3>
//                 <span className="menu-item-dots" />
//                 <strong>{item.price}</strong>
//               </div>

//               <p>{item.description}</p>

//               {item.tag && (
//                 <span className="menu-item-tag">{item.tag}</span>
//               )}
//             </div>
//           </article>
//         ))}
//       </div>
//     </>
//   );
// }







// export default function MenuBook() {


//   // const [categories,menuitems,loading,errro] = useMenu();

//   // const [selectCategory,setSelectedCategory] = useState("all")


//   const bookRef = useRef(null);

//   const [page, setPage] = useState(0);
//   const [dimensions, setDimensions] = useState({
//     width: 470,
//     height: 620,
//     mobile: false,
//   });

//   useEffect(() => {
//     const updateSize = () => {
//       const mobile = window.innerWidth < 768;

//       setDimensions({
//         width: mobile ? 340 : 470,
//         height: mobile ? 570 : 620,
//         mobile,
//       });
//     };

//     updateSize();

//     window.addEventListener("resize", updateSize);
//     return () => window.removeEventListener("resize", updateSize);
//   }, []);

//   const nextPage = () => {
//     bookRef.current?.pageFlip()?.flipNext();
//   };

//   const previousPage = () => {
//     bookRef.current?.pageFlip()?.flipPrev();
//   };

//   const totalPages = menuPages.length + 2;
//   const currentSpread = Math.floor(page / 2) + 1;

//   return (
//     <section className="menu-book-section">
//       <div className="menu-book-intro">
//         <span className="menu-book-eyebrow">A taste of tradition</span>
//         <h1>Our Menu</h1>
//         <p>Discover the flavours and stories behind every dish.</p>
//       </div>

//       <div className="menu-book-stage">
//         <div className="menu-book-cover">
//           <div className="menu-book-cover-inner">
//             <HTMLFlipBook
//               key={dimensions.mobile ? "mobile" : "desktop"}
//               ref={bookRef}
//               width={dimensions.width}
//               height={dimensions.height}
//               size="fixed"
//               minWidth={dimensions.width}
//               maxWidth={dimensions.width}
//               minHeight={dimensions.height}
//               maxHeight={dimensions.height}
//               showCover={false}
//               usePortrait={dimensions.mobile}
//               startPage={0}
//               drawShadow={true}
//               flippingTime={900}
//               maxShadowOpacity={0.45}
//               mobileScrollSupport={true}
//               onFlip={(event) => setPage(event.data)}
//               className="menu-flip-book"
//             >
//               <BookPage pageNumber="01">
//                 <div className="menu-welcome-page">
//                   <span className="menu-welcome-symbol">❧</span>
//                   <p className="menu-welcome-kicker">SHIVAJIMAYA</p>
//                   <h2>A Taste of Maharashtra</h2>
//                   <p>
//                     Prepared with tradition, served with warmth.
//                     Explore our selection of much-loved flavours.
//                   </p>
//                   <span className="menu-welcome-bottom">
//                     Since 2012
//                   </span>
//                 </div>
//               </BookPage>

//               {menuPages.map((menuPage) => (
//                 <BookPage
//                   key={menuPage.pageNumber}
//                   pageNumber={menuPage.pageNumber}
//                 >
//                   <MenuContentPage page={menuPage} />
//                 </BookPage>
//               ))}

//               <BookPage pageNumber="05">
//                 <div className="menu-welcome-page">
//                   <span className="menu-welcome-symbol">✦</span>
//                   <h2>Thank You</h2>
//                   <p>
//                     Thank you for being a part of our story.
//                     We look forward to welcoming you again.
//                   </p>
//                   <span className="menu-welcome-bottom">
//                     SHIVJIMAYA
//                   </span>
//                 </div>
//               </BookPage>
//             </HTMLFlipBook>
//           </div>
//         </div>
//       </div>

//       <div className="menu-book-controls">
//         <button
//           type="button"
//           className="menu-book-nav"
//           onClick={previousPage}
//           disabled={page === 0}
//         >
//           <ChevronLeft size={17} />
//           Previous
//         </button>

//         <div className="menu-book-progress">
//           <span className="menu-book-spread">
//             {String(currentSpread).padStart(2, "0")}
//           </span>
//           <span className="menu-book-progress-line">
//             <span
//               style={{
//                 width: `${Math.min(
//                   100,
//                   ((page + 1) / totalPages) * 100
//                 )}%`,
//               }}
//             />
//           </span>
//           <span className="menu-book-total">
//             {String(Math.ceil(totalPages / 2)).padStart(2, "0")}
//           </span>
//         </div>

//         <button
//           type="button"
//           className="menu-book-nav"
//           onClick={nextPage}
//           disabled={page >= totalPages - 1}
//         >
//           Next
//           <ChevronRight size={17} />
//         </button>
//       </div>
//     </section>
//   );
// } 