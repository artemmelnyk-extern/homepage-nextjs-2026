import fs from"fs";
import { join } from "path";

const getDir = (path:string): string => {
    return join(process.cwd(), path);
}

const BLOG_DIR = getDir("/content/blogs");

const getFileNames = (dir:string): string [] => {
    return fs.readdirSync(dir);
}

const getBlogFileNames = (): string [] => {
    return getFileNames(BLOG_DIR);
}

const getItemInPath = (filePath:string): string => {
    const fileContent = fs.readFileSync(filePath, "utf-8");
    return fileContent;
}

const getBlog = (fileName:string): string => {
    const blog = getItemInPath(join(BLOG_DIR, fileName));

    return blog;
}

export {getBlog, getBlogFileNames};