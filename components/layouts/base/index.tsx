import Head from 'next/head';
import Image from 'next/legacy/image';
import { FunctionComponent, PropsWithChildren } from 'react';
import { Footer, Header, Navbar } from "../../common"


const navigation = [
    { name: 'Blogs', href: '/blogs' },
    //{ name: 'Portfolio', href: '/portfolios' },
]

const BaseLayout: FunctionComponent<PropsWithChildren> = ({ children }) => {
    return (
        <>
            <div className="mx-auto max-w-7xl px-4 space-y-8 sm:px-6 lg:px-8">

                <Head>
                    <title>Melnyk Artem - Homepage - Resume</title>
                    <meta name="ahrefs-site-verification" content="808332d621d8fe8f1e39d63122f45375572d8eca3c016934a4dd5376a32d0e99" />
                    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
                    <meta name="description" content="homepage, robotics engineer, software developer, scrum master" />
                    <meta name="keywords" content="melnyk, artem, scrum master, team lead, robotics engineer, software developer, bio-inspired control, physical human-robot interaction, humanoid robot control, measurement, control, scientific instrumentation." />
                    <meta name="author" content="robotics engineer, scrum master, software developer" />
                    <link rel="icon" href="/favicon.ico" />
                </Head>
                <div className="relative">
                    <div className="relative z-10 bg-white pb-8 sm:pb-16 md:pb-20 lg:w-full lg:max-w-2xl lg:pb-28 xl:pb-32">
                        {/* Navbar Starts */}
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
                        <Header />
                    </div>
                    <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                        <Image
                            priority
                            layout="fill"
                            alt=""
                            className="h-56 w-full object-cover sm:h-72 md:h-96 lg:h-full lg:w-full"
                            src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1369&q=60"
                        />
                    </div>
                </div>

                <div className="mx-auto max-w-2xl py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">
                    {children}
                </div>
            </div>
            <Footer />
        </>
    )
}

export default BaseLayout;