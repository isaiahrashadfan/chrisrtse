import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { Blog } from "../blogFacade";

export const revalidate = 60;

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await Blog.getPost(slug);
  if (!post) notFound();

  return (
    <main className="flex min-h-screen flex-col items-center">
      {/* title banner with video */}
      <header className="relative flex h-[40vh] min-h-[280px] w-full flex-col items-center justify-center overflow-hidden px-6">
        <video
          playsInline
          src="/videos/blog.mp4"
          autoPlay
          loop
          muted
          preload="auto"
          width="1280"
          height="720"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
        ></video>
        <div className="absolute inset-0 z-10 bg-black opacity-30"></div>
        <h1 className="z-20 max-w-4xl select-none text-center font-Arimo text-4xl font-bold text-white md:text-6xl">
          {post.title}
        </h1>
        <p className="z-20 mt-4 font-Anonymous_Pro text-gray-200">
          {new Date(post.created_at).toLocaleDateString()}
        </p>
      </header>

      {/* body */}
      <div className="flex w-full flex-1 flex-col items-center bg-white px-6 pb-[120px] pt-[50px]">
        <article className="w-full max-w-2xl space-y-4 font-Anonymous_Pro text-lg text-black [&_h1]:font-Arimo [&_h1]:text-4xl [&_h1]:font-bold [&_h2]:font-Arimo [&_h2]:text-3xl [&_h2]:font-bold [&_h3]:font-Arimo [&_h3]:text-2xl [&_h3]:font-bold [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:underline">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </article>
      </div>
    </main>
  );
}