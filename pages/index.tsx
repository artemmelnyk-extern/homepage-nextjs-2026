import type { NextPage } from 'next'
import Link from "next/link";
import { BlogList } from '../components/blogs';
import PortfolioList from '../components/portfolios/portfolioList';
import { BaseLayout } from '../components/layouts';
import { getFileNames, getItemInPath } from '../lib/md';
import { getDir } from '../lib/md';
import { join } from 'path';

const navigation = [
  { name: 'Blogs', href: '/blogs' },
  { name: 'Portfolio', href: '/portfolios' },
]

const Home: NextPage = () => {
  return (
    <BaseLayout>
      <h2
        className="text-2xl font-bold tracking-tight text-gray-900">
        Newest Blogs
        <Link legacyBehavior href="/blogs">
          <a className='text-sm ml-1 text-indigo-600'>
            (See All)
          </a>
        </Link>
      </h2>

      <BlogList />
      <br></br>
      <h2
        className="text-2xl font-bold tracking-tight text-gray-900">
        Portfolios
        <Link legacyBehavior href="/portfolios">
          <a className='text-sm ml-1 text-indigo-600'>
            (See All)
          </a>
        </Link>
      </h2>
      <PortfolioList />
    </BaseLayout>
  )
}

export const getStaticProps: GetStaticProps = () => {
  const blogDir = getDir("/content/blogs");
  const blogFileNames = getFileNames(blogDir);
  
  blogFileNames.forEach((blogFileName) => {
    const blogContent = getItemInPath(join(blogDir, blogFileName));
    console.log(blogContent);
  })
  
  return {
    props: {}
  }
}



export default Home