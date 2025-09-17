import Post from "./post";

export interface User {
    id: number
    name: string,
    email: string,
    tel: string,
    firstname: string,
    lastname: string
    phone: string
    posts: Array<Post>
}