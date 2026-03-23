import '../styles/globals.css';
import type { AppProps } from 'next/app';
import { DefaultSeo } from 'next-seo';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <DefaultSeo
        title="Ad'z Catering Limited | Construction Site Catering Services"
        titleTemplate="%s"
        defaultTitle="Ad'z Catering Limited | Construction Site Catering Services"
        description="Professional catering services for construction sites. On-site cafeterias, mobile food trucks, food cabins, vending machines, and meeting preparations. Quality meals for construction workers in the UK."
        openGraph={{
          url: 'https://adzcatering.co.uk',
          images: [],
          site_name: "Ad'z Catering Limited",
        }}
        additionalMetaTags={[
          {
            property: 'theme-color',
            content: '#d35400',
          },
        ]}
        additionalLinkTags={[
          {
            rel: 'icon',
            href: '/favicon.ico',
          },
        ]}
      />
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
