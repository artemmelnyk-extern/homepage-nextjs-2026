import type { GetStaticProps, NextPage } from 'next'
import Link from "next/link";
import { BlogList } from '@components/blogs';
import { PortfolioList } from '@components/portfolios';
import { BaseLayout } from '@components/layouts';
import { getBlogs } from '@lib/blogs';
import { Blog } from '@interfaces/Blog';
import { saveSearchData } from '@lib/md';
import { getPortfolios } from '@lib/portfolios';
import { Portfolio } from '@interfaces/Portfolio';
import AnimatedLines from "@components/AnimatedLines";
import Testimonials from "@components/Testimonials";



type Props = {
  blogs: Blog[];
  portfolios: Portfolio[];
}



const Home: NextPage<Props> = ({ blogs, portfolios }) => {
  return (
    <BaseLayout>
      {/* Animated Background */}

      {/* Centered CV Button */}
      <div className="flex justify-center items-center my-10 relative">
        <a 
          href="/CV_Artem_MELNYK_2025_Ampere_EN.pdf" 
          download
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all">
          Download my CV
        </a>
      </div>

      <h2 className="text-2xl font-bold tracking-tight text-gray-900">
        Newest Blogs
        <Link legacyBehavior href="/blogs">
          <a className='text-sm ml-1 text-indigo-600'>
            (See All)
          </a>
        </Link>
      </h2>
      <BlogList blogs={blogs} />
      
      <br />
      <h2 className="text-2xl font-bold tracking-tight text-gray-900">
        Portfolios
        <Link legacyBehavior href="/portfolios">
          <a className='text-sm ml-1 text-indigo-600'>
            (See All)
          </a>
        </Link>
      </h2>
      <PortfolioList portfolios={portfolios} />

      <div className="min-h-screen bg-white">
      <div className="container mx-auto p-8" >
      <div className="testimonial-card">
        <Testimonials />
      </div>
    </div>   </div>

    </BaseLayout>
  )
}

export const getStaticProps: GetStaticProps = () => {
  const blogs = getBlogs();
  const portfolios = getPortfolios();

  const content = {
    blogs,
    portfolios
  }

  saveSearchData(content);
  
  return {
    props: {
      blogs: blogs.slice(0, 4), 
      portfolios: portfolios.slice(0, 4)
    }
  }
}

export default Home;
