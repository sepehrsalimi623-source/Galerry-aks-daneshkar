import { useState ,useEffect} from 'react'
import axios from 'axios'



function App() {


const[photos,setPhotos] = useState([])
const[page,setPage] = useState(1);
const[loading,setLoading] = useState(false)

// const API_KEY = "y60wDiw1ms7pwQQycph0trPMGWQ1cG4DsGwVIbMYDWY"

const API_KEY = import.meta.env.VITE_UNSPLASH_KEY;


const loadImages = async(pageNum=1) => {

console.log("My Key is:", API_KEY);


try {
  const response = await axios.get(
`https://picsum.photos/v2/list?page=${pageNum}&limit=12`,


 );

if(pageNum === 1){
  setPhotos(response.data);
}
else{
  setPhotos((prevState)=>[...prevState,...response.data])
}




}

catch(error) {
  alert(error)
}
  
setLoading(false)

}


useEffect(()=>{
  loadImages(1);
},[])

const loadmore = ()=> {
   const nextPage = page + 1;
   setPage(nextPage);
   loadImages(nextPage);
}
 










  return (
    <>
  <div className="p-[20px] w-[100vw] h-[100vh] bg-[white]">
<h2> Picsum gallery</h2>

<div className='grid grid-cols-4 gap-[16px]'>

{
  photos.map((photo,index)=>(

<img 
  src={photo.download_url} 
  alt={photo.author} 
  key={index} 
  className="w-full h-auto" // این کلاس را هم بده که عکس‌ها خیلی بزرگ نشوند
/>
  ))
}

</div>

<button onClick={loadmore} className='py-[8px] px-[16px]'>
  load more
</button>

  </div>
    </>
  )
}

export default App
