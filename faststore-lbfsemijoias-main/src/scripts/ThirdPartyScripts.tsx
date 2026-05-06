
import CustomProductSeo from "./Seo/CustomProductSeo";
import MockedHeader from "./MockedMenu/mockedMenu";
import FooterMockedComponent from "./MockedMenu/mockedFooter";
import ViewportMeta from "./ViewportMeta";
const ThirdPartyScripts = () => {
  return (
    <>
      <ViewportMeta />
      {/* Google Tag Manager - Deferred */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-K3MZ4QN');`,
        }}
      />
      {/* End Google Tag Manager */}


        {/* Demanda Live SEO  */}
      <noscript>
        <MockedHeader />
        <main style={{minHeight:"500px"}}>

        </main>
        <FooterMockedComponent />
      </noscript>

      
      {/* Google Tag Manager (noscript) */}
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-K3MZ4QN"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
      {/* End Google Tag Manager (noscript) */}
    </>
  );
};



export default ThirdPartyScripts;
