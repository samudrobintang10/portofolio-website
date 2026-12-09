import Head from "next/head";

const title = "Bintang Samudro | Freelance Web Developer & System Analyst";
const description =
  "Freelance React web developer and system analyst. I build fast, clean websites and web applications, from requirements to deployment. Based in Indonesia.";

export default function Layout(props) {
  return (
    <div className="bintang-samudro">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#E5CDA7" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content="/images/bintang-main.jpg" />
        <meta name="twitter:card" content="summary" />
        <link rel="icon" href="/images/bintang-small-light.svg" />
      </Head>
      {props.children}
    </div>
  );
}
