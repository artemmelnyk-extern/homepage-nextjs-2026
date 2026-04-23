import { join } from "path";
import { Blog } from "../interfaces/Blog";
import { getDir, getFileNames, getItemInPath, getAllItems } from "./md";
import {markdownToHtml} from "./md";

const BLOG_DIR = getDir("/content/blogs");

const getBlogFileNames = (): string[] => {
    return getFileNames(BLOG_DIR);
}

const getBlogsSlugs = () => {
    return getBlogFileNames().map(fileName => fileName.replace(/\.md$/, ""));
}

const getBlog = (fileName: string): Blog => {
    const blog = getItemInPath(join(BLOG_DIR, fileName)) as Blog;
    blog.slug = fileName.replace(/\.md$/, "");
    return blog;
}

const getBlogBySlug = (slug: string) => {
    const fileName = slug + ".md";
    if (process.env.NODE_ENV === 'development') console.log(fileName);
    return getBlog(fileName);
}

const getBlogBySlugWithMarkdown = async (slug: string): Promise<Blog> => {
    const blog = getBlogBySlug(slug);
    blog.content = await markdownToHtml(blog.content);
    return blog;
}

const getBlogs = (): Blog[] => {
    const names = getBlogFileNames();
    return getAllItems(names, getBlog) as Blog[];
}

export { getBlogs, getBlogFileNames, getBlogsSlugs, getBlogBySlug, getBlogBySlugWithMarkdown};

