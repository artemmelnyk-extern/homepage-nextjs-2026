import fs from "fs";
import { join } from "path";
import { Blog } from "../interfaces/Blog";
import matter from "gray-matter";
import { MarkdownItem } from "../interfaces/Markdown";
import { isTemplateSpan } from "typescript";

const getDir = (path: string): string => {
    return join(process.cwd(), path);
}

const BLOG_DIR = getDir("/content/blogs");

const getFileNames = (dir: string): string[] => {
    return fs.readdirSync(dir);
}

const getBlogFileNames = (): string[] => {
    return getFileNames(BLOG_DIR);
}

const getItemInPath = (filePath: string): MarkdownItem => {
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(fileContent);
    return { ...data, content } as MarkdownItem;
}

const getBlog = (fileName: string): Blog => {
    const blog = getItemInPath(join(BLOG_DIR, fileName)) as Blog;

    return blog;
}

const getAllItems = (fileNames: string[]) => {
    const items = fileNames.map((name) => getBlog(name));
    return items;
}

const getBlogs = (): Blog[] => {
    const names = getBlogFileNames();
    return getAllItems(names);
}



export { getBlog, getBlogs, getBlogFileNames };