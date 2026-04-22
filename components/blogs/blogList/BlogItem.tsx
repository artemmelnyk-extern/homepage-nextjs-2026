
import Link from 'next/link';
import Image from 'next/image';
import { Blog } from '@interfaces/Blog';
import { FunctionComponent } from 'react';
import { shortify } from '@lib/client/utils';

type Props = {
    blog: Blog;
}

export const BlogItem: FunctionComponent<Props> = ({ blog }) => {
    return (
        <div className="group">
            <div className="h-80 aspect-w-1 aspect-h-1 w-full rounded-md bg-gray-200 group-hover:opacity-75 lg:aspect-none lg:h-40">
                <Link legacyBehavior href={`/blogs/${blog.slug}`}>
                    <a>
                        <div className="relative h-80 aspect-w-1 aspect-h-1 w-full rounded-md bg-gray-200 group-hover:opacity-75 lg:aspect-none lg:h-40">
                            <Image
                                priority
                                layout="fill"
                                objectFit="cover"
                                src={blog.coverImage}
                                className="rounded-lg hover:cursor-pointer"
                                alt={blog.title}
                            />
                        </div>
                    </a>
                </Link>
            </div>
            <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                    <time dateTime={blog.date}>{blog.date}</time>
                    {blog.readingTime && <span>{blog.readingTime} min read</span>}
                </div>
                <div>
                    <h3 className="text-sm text-gray-700 font-bold">
                        <span aria-hidden="true" className="inset-0" />
                        {shortify(blog.title)}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                        {shortify(blog.description)}
                    </p>
                    {blog.tags && blog.tags.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                            {blog.tags.map(tag => (
                                <span key={tag} className="inline-block bg-indigo-50 text-indigo-700 text-xs px-2 py-0.5 rounded-full">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <Link
                legacyBehavior
                href={`/blogs/${blog.slug}`}>
                <a className="text-sm font-bold text-gray-700">
                    Read More
                </a>
            </Link>
        </div>
    )
}