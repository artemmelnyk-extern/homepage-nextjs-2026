import fs from "fs";
import { join } from "path";
import matter from "gray-matter";
import { ContentItemName, MarkdownContent, MarkdownItem, SearchContent } from "../interfaces/Markdown";
import { remark } from "remark";
import html from "remark-html";
import remarkGfm from "remark-gfm";
import { Blog } from "@interfaces/Blog";

const getDir = (path: string): string => {
    return join(process.cwd(), path);
}

const getFileNames = (dir: string): string[] => {
    return fs.readdirSync(dir);
}

const getItemInPath = (filePath: string): MarkdownItem => {
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(fileContent);
    const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
    const readingTime = Math.max(1, Math.ceil(wordCount / 200));
    return { ...data, content, readingTime } as MarkdownItem;
}

const getAllItems = (fileNames: string[], get: (name: string) => MarkdownItem) => {
    const items = fileNames
    .map((name) => get(name))
    .sort((a, b) => (a.date > b.date ? -1 : 1));
    return items;
}

const markdownToHtml = async (markdown: string) => {
    const result = await remark().use(html).use(remarkGfm).process(markdown);
    return result.toString();
}

const saveSearchData = (content: MarkdownContent) => {
    const searchFile = getDir("/content/search/index.json");
    const searchItemList: SearchContent[] = [];

    Object.keys(content).forEach((dataSource) => {
        const contentName = dataSource as ContentItemName;

        content[contentName].forEach((blogOrPortfolio) => {
            const searchItem = {
              slug: blogOrPortfolio.slug,
              title: blogOrPortfolio.title,
              description: blogOrPortfolio.description,
              category: contentName
            };
            
            searchItemList.push(searchItem);
            
          });
    });
  

  
    fs.writeFileSync(searchFile, JSON.stringify(searchItemList, null, 2));
}


export { getDir, getFileNames, getItemInPath, getAllItems, markdownToHtml, saveSearchData};