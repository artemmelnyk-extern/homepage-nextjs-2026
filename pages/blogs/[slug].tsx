import { Blog } from '@interfaces/Blog';
import Image from 'next/image';
import { getBlogBySlug, getBlogs } from '@lib/blogs';
import { GetStaticPaths, GetStaticProps, NextPage } from 'next/types'
import { PageLayout } from '../../components/layouts';
import { getBlogsSlugs } from '@lib/blogs';
import { ParsedUrlQuery } from 'querystring';
import { getBlogBySlugWithMarkdown } from '@lib/blogs'
import { BlogHeader } from '@components/blogs';

type Props = {
    blog: Blog;
};

const BlogDetail: NextPage<Props> = ({ blog }) => {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: blog.title,
        description: blog.description,
        image: blog.coverImage,
        author: { '@type': 'Person', name: blog.authorName },
        datePublished: blog.date,
        url: `https://melnyk.ovh/blogs/${blog.slug}`,
    };
    return (
        <>
            <PageLayout
                pageTitle={blog.title}
                description={blog.description}
                ogImage={blog.coverImage}
                canonicalUrl={`/blogs/${blog.slug}`}
            >
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                <div className="w-2/3 m-auto">
                    {/* Blog Header Starts */}
                    <BlogHeader blog={blog} />
                    {/* Blog Header Ends */}
                    <article className="prose lg:prose-lg markdown-image-50">
                        {/* Blog Content Here */}
                        <div dangerouslySetInnerHTML={{ __html: blog.content }} />
                    </article>
                </div>
            </PageLayout>
        </>
    )
}

interface Params extends ParsedUrlQuery {
    slug: string;
}

export const getStaticProps: GetStaticProps<Props, Params> = async (context) => {
    const { slug } = context.params!;
    const blog = await getBlogBySlugWithMarkdown(slug);
    //const blog = getBlogBySlug(slug);

    return {
        props: { blog }
    };
};

export const getStaticPaths: GetStaticPaths = () => {
    const slugs = getBlogsSlugs();
    const paths = slugs.map(slug => ({ params: { slug } }));

    return {
        paths,
        fallback: false
    };
};



export default BlogDetail;
