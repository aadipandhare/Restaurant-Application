import review1 from "../assets/assets.js"
import meal from '../assets/assets.js'
import assets from './../assets/assets';



const videoReviews =[
    {
        id:1,
        name:"Rahul & Family",
        subtitle:"Family Dinning",
        quote:"The food reminded us of home. A wonderful experience!",
        video:assets.meal,
        // poster:"../assets/logo.png",
        poster:assets.logo
       
    },

    {
    id: 2,
    name: "Priya S.",
    subtitle: "Food Lover",
    quote: "Loved the authentic Maharashtrian thali!",
    video: assets.meal,
    poster: "../assets/logo.png",
    
  },
  {
    id: 3,
    name: "Amit P.",
    subtitle: "Restaurant Guest",
    quote: "Great food, beautiful ambience and lovely service.",
    video:assets.review1,
    poster: "/images/guest-3.jpg",
  },
  {
    id: 4,
    name: "Amit P.",
    subtitle: "Restaurant Guest",
    quote: "Great food, beautiful ambience and lovely service.",
    video:"../assets/review1.mp4",
    poster: "/images/guest-3.jpg",
  },
]

export default videoReviews;