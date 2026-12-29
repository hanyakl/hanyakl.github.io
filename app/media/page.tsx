import MediaLibraryPlayer from "./media-library-player";

export const metadata = {
  title: "المكتبة المرئية | رسالة خير",
  description: "مشغل داخلي للمواد المرئية المتاحة من مصادر خارجية.",
};

export default function MediaPage() {
  return <MediaLibraryPlayer />;
}
