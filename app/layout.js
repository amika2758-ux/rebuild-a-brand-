import "./globals.css";

export const metadata = {
  title: "Kerala Kalamandalam — The Living Heritage",
  description: "A home for the living traditions of Kerala's performing arts. Discover Kathakali, Koodiyattam, Mohiniyattam and the artists who carry them forward.",
  openGraph: {
    title: "Kerala Kalamandalam — The Living Heritage",
    description: "Discover Kerala Kalamandalam, a home for Kerala's classical performing arts and the artists who carry them forward.",
    type: "website",
    locale: "en_IN",
    siteName: "Kerala Kalamandalam",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kerala Kalamandalam — The Living Heritage",
    description: "Discover Kerala Kalamandalam and Kerala's classical performing arts.",
  },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
