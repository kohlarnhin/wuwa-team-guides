/** public/ 下的静态资源路径，自动带上 Vite base（GitHub Pages 子路径） */
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`

