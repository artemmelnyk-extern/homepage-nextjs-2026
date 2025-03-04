

const Header = () => {
    return (
        <main className="mx-auto mt-10 max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
                    <span className="block xl:inline">Welcome to my</span>{' '}
                    <span className="block text-indigo-600 xl:inline">little space</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 sm:mx-auto sm:mt-5 sm:max-w-xl sm:text-lg md:mt-5 md:text-xl lg:mx-0">
                    My name is <strong>Artem Melnyk</strong>, and I am an experienced <strong> Embedded Software Developer at </strong>
                    <a href="https://www.celad.com/" className="text-indigo-600 hover:underline" target="_blank" rel="noopener noreferrer">CELAD</a>,
                    <strong>IT Director at </strong>
                    <a href="https://www.itma.tech/" className="text-indigo-600 hover:underline" target="_blank" rel="noopener noreferrer">ITMA</a>, 
                    and a former researcher specializing in robotics, embedded systems, and AI-driven industrial automation.<br /><br />

                   I have expertise in modern and secure C++, Python, and Android development, with a strong background in robotics software with
                   <strong> ROS/ROS2, Unity, DevOps, automotive software, and communication systems</strong>.<br /><br />

                    On my blog, I share insights on <strong>AI, robotics, industrial automation, and software development</strong>, 
                    everaging <strong>ChatGPT for structured content creation</strong>.<br /><br />

                    Feel free to explore my posts, research, and projects!
                </p>

                {false &&
                    <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                        <div className="rounded-md shadow">
                            <a
                                href="#"
                                className="flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 md:py-4 md:px-10 md:text-lg"
                            >
                                My Portfolio
                            </a>
                        </div>
                        <div className="mt-3 sm:mt-0 sm:ml-3">
                            <a
                                href="#"
                                className="flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-100 px-8 py-3 text-base font-medium text-indigo-700 hover:bg-indigo-200 md:py-4 md:px-10 md:text-lg"
                            >
                                CV
                            </a>
                        </div>
                    </div>
                }
            </div>
        </main>
    );
}

export default Header;
