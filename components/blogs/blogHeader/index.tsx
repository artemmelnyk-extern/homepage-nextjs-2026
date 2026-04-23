import { Blog } from "@interfaces/Blog";
import { FunctionComponent} from "react";
import Image from "next/image";

type Props = {
    blog: Blog;
}

const BlogHeader: FunctionComponent<Props> = ({ blog }) => {
    return (
        <div className="blog-detail-header">
            <div className="flex flex-row justify-between mb-2">
                <div className="flex items-center">
                    <div className="flex-shrink-0">
                        <a href="#">
                            <span className="sr-only">{blog.authorName}</span>
                            <div className="relative h-10 w-10 !mb-0" >
                                {<Image
                                    priority
                                    fill
                                    style={{ objectFit: 'cover' }}
                                    className="rounded-full"
                                    src={blog.authorImage} alt={`${blog.authorName} avatar`}
                                />}
                            </div>
                        </a>
                    </div>
                    <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900 !mb-0">
                            <a href="#" className="hover:underline">
                                {blog.authorName}
                            </a>
                        </p>
                        <div className="flex space-x-1 text-sm text-gray-500">
                            <time dateTime={blog.date}>{blog.date}</time>
                            {blog.readingTime && (
                                <>
                                    <span aria-hidden="true">&middot;</span>
                                    <span>{blog.readingTime} min read</span>
                                </>
                            )}
                        </div>
                    </div>
                </div>
                <div className="flex self-end">
                    {/* Social Links Here */}
                </div>
            </div>
            <h1 className="font-bold text-4xl mb-1">{blog.title}</h1>
            <h2 className="blog-detail-header-subtitle mb-2 text-xl text-gray-600">{blog.description}</h2>
            {blog.tags && blog.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                    {blog.tags.map(tag => (
                        <span key={tag} className="inline-block bg-indigo-50 text-indigo-700 text-xs px-2 py-1 rounded-full">
                            {tag}
                        </span>
                    ))}
                </div>
            )}
            <div className="h-96 bg-black mx-auto w-full relative">
                <Image
                    priority
                    fill
                    style={{ objectFit: 'cover' }}
                    src={blog.coverImage} alt={blog.title} />
            </div>
        </div>

    )
}

export default BlogHeader;