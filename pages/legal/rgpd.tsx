import Head from "next/head";

const RGPDPage = () => {
  return (
    <>
      <Head>
        <title>Privacy Policy - RGPD</title>
        <meta name="description" content="Privacy policy of melnyk.ovh, ensuring compliance with GDPR regulations." />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main className="max-w-3xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
        <p className="mb-4">Last updated: 15-03-2025</p>

        <h2 className="text-2xl font-semibold mt-6 mb-2">1. Collection of Personal Data</h2>
        <p className="mb-4">
          The website <strong>melnyk.ovh</strong> does not collect, store, or process any personal data from its visitors.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-2">2. Use of Cookies</h2>
        <p className="mb-4">
          This website does not use tracking cookies or advertising cookies. No cookies are stored on your device for analytics or marketing purposes.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-2">3. Third-Party Services</h2>
        <p className="mb-4">
          This website does not use any third-party services that collect personal data (e.g., Google Analytics, Facebook Pixel, etc.).
          However, certain external resources (such as web hosting, font services, or embedded videos) may generate requests to third-party servers.
          We recommend reviewing their respective privacy policies if needed.
        </p>

        <h2 className="text-2xl font-semibold mt-6 mb-2">4. Website Hosting</h2>
        <p className="mb-4">
          This website is hosted by:
        </p>
        <p className="mb-4">📍 <strong>OVHcloud</strong></p>
        <p className="mb-4">📩 <a href="https://www.ovhcloud.com/en/contact/" target="_blank" rel="noopener noreferrer">OVHcloud Contact Page</a></p>

        <h2 className="text-2xl font-semibold mt-6 mb-2">5. Contact</h2>
        <p className="mb-4">If you have any questions regarding this privacy policy, you can contact us at:</p>
        <p className="mb-4">📩 <span style={{ unicodeBidi: 'bidi-override', direction: 'rtl' }}>.moc.liamg@kynlemmetra</span></p>
      </main>
    </>
  );
};

export async function getStaticProps() {
  return {
    props: {},
  };
}

export default RGPDPage;
