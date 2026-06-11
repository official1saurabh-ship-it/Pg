import { Helmet } from 'react-helmet-async';

const SEO = ({
  title = 'PG Management Software | Biosoftech - Smart Solutions for Property Owners',
  description = 'Simplify paying guest accommodation management with Biosoftech. Our PG Management software handles room allocation, rent collection, and resident inquiries.',
  keywords = 'PG Management Software, Paying Guest Software, Accommodation Management, Rent Collection, Property Management, Biosoftech',
  ogTitle = 'PG Management - Biosoftech',
  ogDescription = 'Manage your PG property effortlessly with Biosoftech. Our software automates room allocation, rent collection, and resident communication.',
  canonical = 'https://www.biosoftech.com/pg-management',
  schema
}) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta property="og:title" content={ogTitle} />
      <meta property="og:description" content={ogDescription} />
      <meta property="og:type" content="website" />
      <link rel="canonical" href={canonical} />
      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  );
};

export default SEO;
