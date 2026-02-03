import { useState, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Posts from './components/Posts.jsx';

function App() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  async function loadPosts(page){
    if(loading)
      return
    setLoading(true);
    try{
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=20`)
      if(!response.ok)
      {
        throw new Error("Posts not found");
      }
      const data = await response.json();
      if(data.length === 0)
        setHasMore(false);
      else{
        setPosts(prev => [...prev, ...data])
        setLoading(false)
      }


    }
    catch(error){
      console.log("there was an issue fetching posts")
    }
    finally{
      setLoading(false)
    }
  }

  useEffect(()=>{loadPosts(page)},[page])


  useEffect(() =>{
      function handleScroll(){
      const scrollTop = window.scrollY; //how far have scrolled from top
      const windowHeight = window.innerHeight; 
      const documentHeight = document.documentElement.scrollHeight;
      const distanceFromBottom = documentHeight - (scrollTop + windowHeight);

      if(distanceFromBottom < 100 && !loading && hasMore)
        setPage(pag => pag+1)
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll',handleScroll);
  },[hasMore, loading])


  /** 
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  },[loading, amountLoaded])*/

  return (
    <div className="multiplePosts">
      <p> Hello</p>
      {loading && <p> Loading...</p>}
      {posts.map((post)=>(
        <Posts key={post.id} title={post.title} body={post.body}/>
      ))}
      {!hasMore && <p>No more posts!</p>}
    </div>
  )
}

export default App
