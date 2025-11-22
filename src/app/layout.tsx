import "./globals.css";
import localFont from "next/font/local";
import ReactQueryProviders from "@/providers/ReactQueryProviders";
import HeaderOrg from "@/components/organisms/HeaderOrg";
import FooterOrg from "@/components/organisms/FooterOrg";

export const metadata = {
  title: "시네마스코프",
  description: "시네마스코프는 다양한 영화 및 TV 프로그램 정보를 제공합니다.",
  keywords: ["영화", "TV", "드라마", "시네마", "영화 정보", "드라마 추천"],
  openGraph: {
    title: "시네마스코프",
    description: "시네마스코프는 다양한 영화 및 TV 프로그램 정보를 제공합니다.",
    type: "website",
    locale: "ko_KR",
  },
};

const pretendard = localFont({
  src: "../fonts/PretendardVariable.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${pretendard.className} flex flex-col min-h-screen`}>
        <ReactQueryProviders>
          <HeaderOrg />
          <main className="flex-grow">{children}</main>
          <FooterOrg />
        </ReactQueryProviders>
      </body>
    </html>
  );
}
