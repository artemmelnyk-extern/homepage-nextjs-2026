import fs from"fs";
import { join } from "path";

const getDir = (path:string): string => {
    return join(process.cwd(), path);
}


const getFileNames = (dir:string): string [] => {
    return fs.readdirSync(dir);
}

export {getFileNames, getDir};