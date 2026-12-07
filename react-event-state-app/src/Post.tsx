import { use } from "react"
import PostCard from "./PostCard";

export default function Post({postDataPromise}){
    const posts = use(postDataPromise);
    console.log(posts)
    return (
        <div>
            <h1>Posts: {posts.length}</h1>
            {
                posts.map(post => <PostCard post={post}></PostCard>)
            }
        </div>
    )
}