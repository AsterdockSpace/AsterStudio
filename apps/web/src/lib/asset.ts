/** public/ 下静态文件的地址。站点部署在子路径下时（vite 的 base），前面带上那一段。 */
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, "");
