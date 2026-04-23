import Head from 'next/head';
import { FunctionComponent, PropsWithChildren } from 'react';
import { Footer, Navbar } from "../../common"


const navigation = [
    { name: 'Blogs', href: '/blogs' },
    { name: 'Portfolio', href: '/portfolios' },
]

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://melnyk.ovh';

type Props = {
    pageTitle: string;
    description?: string;
    ogImage?: string;
    canonicalUrl?: string;
}

const PageLayout: FunctionComponent<PropsWithChildren<Props>> = ({ children, pageTitle, description, ogImage, canonicalUrl }) => {
    const metaDescription = description ?? 'Personal blog of Artem Melnyk — embedded software, robotics, AI, and DevOps.';
    const metaImage = ogImage ?? `${SITE_URL}/avatars/Artem-Melnyk.jpeg`;
    const metaUrl = canonicalUrl ? `${SITE_URL}${canonicalUrl}` : SITE_URL;
    return (
        <>
            <div className="page-layout mx-auto max-w-7xl px-4 space-y-8 sm:px-6 lg:px-8">

                <Head>
                    <title>{pageTitle}</title>
                    <meta name="ahrefs-site-verification" content="808332d621d8fe8f1e39d63122f45375572d8eca3c016934a4dd5376a32d0e99" />
                    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
                    <meta name="description" content={metaDescription} />
                    <meta name="keywords" content="melnyk, artem, scrum master, team lead, robotics engineer, software developer, bio-inspired control, physical human-robot interaction, humanoid robot control, measurement, control, scientific instrumentation." />
                    <meta name="author" content="Artem Melnyk" />
                    <link rel="canonical" href={metaUrl} />
                    <link rel="icon" href="/favicon.ico" />
                    {/* Open Graph */}
                    <meta property="og:type" content="article" />
                    <meta property="og:site_name" content="Artem Melnyk" />
                    <meta property="og:title" content={pageTitle} />
                    <meta property="og:description" content={metaDescription} />
                    <meta property="og:image" content={metaImage} />
                    <meta property="og:url" content={metaUrl} />
                    {/* Twitter Card */}
                    <meta name="twitter:card" content="summary_large_image" />
                    <meta name="twitter:title" content={pageTitle} />
                    <meta name="twitter:description" content={metaDescription} />
                    <meta name="twitter:image" content={metaImage} />
                </Head>

                {/* Navbar Starts */}
                <div className="relative bg-white pb-8 lg:w-full lg:max-w-2xl">
                    <>
                        <svg
                            className="absolute inset-y-0 right-0 hidden h-full w-48 translate-x-1/2 transform text-white lg:block"
                            fill="currentColor"
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                        >
                            <polygon points="50,0 100,0 50,100 0,100" />
                        </svg>
                        <Navbar />
                    </>

                </div>
                {/* Navbar Ends */}
                <div className="mx-auto max-w-2xl px-4 lg:max-w-7xl">
                    {children}
                </div>
            </div>
            <Footer />
        </>
    )
}

export default PageLayout;