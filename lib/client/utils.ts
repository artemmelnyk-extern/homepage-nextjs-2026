import searchIndex from "@content/search/index.json";

const getLocalSearchIndex = () => {
    return searchIndex;
}

const shortify = (text: string, length = 70) => {
    if (text.length > length) {
        return text.substring(0, length) + " ...";
    }
    return text;
}

export {  getLocalSearchIndex, shortify};

