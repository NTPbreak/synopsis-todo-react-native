export default interface Post {
    category: string,
    title: string,
    id?: number,
    image?: string,
    thumbnail?: string,
    content?: string,
    body?: string,
    status: 'published' | 'Not published',
    publishedAt?: string,
    userId: number,
}