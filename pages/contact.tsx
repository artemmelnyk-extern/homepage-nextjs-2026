import { BaseLayout } from '@components/layouts';
import { ContactForm } from '@components/contact';

const Contact = () => {
  return (
    <BaseLayout>
      <div className="relative py-16 bg-white overflow-hidden">
        <div className="relative px-4 sm:px-6 lg:px-8">
          <div className="text-lg max-w-prose mx-auto">
            <h1>
              <span className="block text-base text-center text-indigo-600 font-semibold tracking-wide uppercase">
                Get in Touch
              </span>
              <span className="mt-2 block text-3xl text-center leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                Contact Me
              </span>
            </h1>
            <p className="mt-8 text-xl text-gray-500 leading-8 text-center">
              Have a question or want to work together? Feel free to reach out!
            </p>
          </div>

          <div className="mt-12">
            <ContactForm />
          </div>

          <div className="mt-12 text-center">
            <div className="text-base text-gray-500">
              <p className="mb-2">You can also reach me directly:</p>
              <p className="text-indigo-600 font-medium">
                <a href="mailto:artem.melnyk@gmail.com">artem.melnyk@gmail.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
};

export async function getStaticProps() {
  return {
    props: {},
  };
}

export default Contact;
