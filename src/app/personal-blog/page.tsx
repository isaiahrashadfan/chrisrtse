import Link from "next/link";
import { Blog, makePreview } from "./blogFacade";

export const revalidate = 3600; // rebuild at most once an hour

export default async function PersonalBlog() {
  const posts = await Blog.getPosts();

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      {/* hero */}
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="text-4xl text-center text-white md:text-7xl font-Arimo font-bold z-20 pointer-events-none select-none">
          PERSONAL BLOG
        </h1>
        <video
          playsInline
          src="/videos/blog.mp4"
          autoPlay
          loop
          muted
          preload="auto"
          width="1280"
          height="720"
          className="object-cover absolute w-screen h-screen justify-center z-0 pointer-events-none"
        ></video>
        <div className="bg-black absolute w-full h-screen justify-center z-10 opacity-30"></div>
      </div>

      {/* posts */}
      <div className="flex pt-[50px] w-full flex-col items-center justify-center bg-white">
        {posts.length === 0 ? (
          <>
            <h1 className="text-center text-4xl md:text-7xl font-Arimo text-black font-bold pt-[50px] pb-[120px]">
              NOTHING HERE YET
            </h1>
            <p className="text-xl text-center md:text-2xl font-Anonymous_Pro text-black font-bold py-[30px] whitespace-pre-line">
              {"Please be patient!\n🙇‍♂️🙇‍♂️🙇‍♂️"}
            </p>
          </>
        ) : (
          <ul className="w-full max-w-2xl space-y-8 px-6 pb-[120px]">
            {posts.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/personal-blog/${p.slug}`}
                  className="text-2xl md:text-3xl font-Arimo font-bold text-black underline"
                >
                  {p.title}
                </Link>
                <p className="mt-1 text-sm font-Anonymous_Pro text-gray-500">
                  {new Date(p.created_at).toLocaleDateString()}
                </p>
                <p className="mt-2 font-Anonymous_Pro text-black">
                  {makePreview(p.content)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}