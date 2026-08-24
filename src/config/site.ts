export const siteConfig = {
  name: "Ferrepesca",
  title: "Ferrepesca | Ferretería, pesca, campo y herramientas",
  description:
    "Landing page de Ferrepesca preparada para catálogo, cotizaciones por WhatsApp, marcas, ubicación y contacto local.",
  canonicalUrl: "https://www.ferrepesca.com/",
  logoPath: "/images/logo/ferrepesca-logo.svg",

  catalog: {
    completePdf: "/catalogo/catalogo-ferrepesca.pdf",
    categoryPdfs: {} as Record<string, string>,
  },

  contact: {
    whatsappNumber: "+52 1 311 257 8415",
    phone: "311 212 1262",
    email: "ferrepesca1@hotmail.com",
    address: "Calle San Luis Nte. 405, Centro, 63000 Tepic, Nay.",
    hours: "8:30 a.m. - 5:30 p.m.",

    googleMapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3711.8423030944055!2d-104.89093062472989!3d21.51389598025964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x84273700914fa763%3A0x6d5496db4482b79a!2sFerrepesca%20Nayarit!5e0!3m2!1ses!2smx!4v1787262372393!5m2!1ses!2smx",

    directionsUrl:
      "https://maps.app.goo.gl/faT4jSgiSp5HA7d46",

    social: {
      facebook:
        "https://www.facebook.com/FerrepescaNayarit?locale=es_LA",
      instagram:
        "https://www.instagram.com/ferrepescanayarit?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
      tiktok: 
        "https://www.tiktok.com/@ferrepesca.nayari",
    },
  },
};