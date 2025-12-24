import { useState } from "react";

function Youtube()
{
    const[likes,setLikes]=useState(0);
    function handleLike()
    {
        setLikes(likes+1);
    }
    return(
        <div>
            <h5>Youtube</h5>
            <iframe width="560" height="315" src="https://www.youtube.com/embed/T94PHkuydcw?si=9cvvVZ64IaAfxLqn" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            <button onClick={()=>handleLike()}>{likes}👍🏻</button>
            <button>Share</button>
            <button>Subscribe</button>
        </div>
    )
}
export default Youtube;