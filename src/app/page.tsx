import BooksLibrary from "@/components/books-library";
import DetailsBackground from "@/components/details-bg";
import LibraryHeader from "@/components/library-header";
import NavigationControls from "@/components/navigation-controls";
import NovelDetails from "@/components/novel-details";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <DetailsBackground />

      <NavigationControls />
      <div className="items-center absolute left-60 top-16 justify-start flex h-screen w-screen">
        <BooksLibrary />
      </div>
      <div className="w-screen items-center justify-center flex h-screen">
        <LibraryHeader />
      </div>
      <div className="pl-170 w-screen h-screen absolute">
        <NovelDetails />
      </div>
    </div>
  );
}
