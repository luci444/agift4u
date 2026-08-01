import Gallery from "@/components/Gallery";
import { gallery } from "@/lib/gallery";

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-950 via-black to-black">
      <Gallery images={gallery} />
    </main>
  );
}