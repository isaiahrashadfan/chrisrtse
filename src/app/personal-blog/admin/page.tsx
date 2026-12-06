"use client";

import { useEffect, useRef, useState } from "react";
import { Blog, Post } from "../blogFacade";
import Link from "next/link";

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const inputClass =
  "w-full border-2 border-black bg-white p-3 font-Anonymous_Pro text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-black";
const buttonClass =
  "bg-black px-6 py-3 font-Arimo font-bold uppercase tracking-wide text-white transition hover:bg-gray-800";

const emptyForm = { title: "", slug: "", content: "", published: false };

// Same hero as your blog page
function Hero({ title }: { title: string }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h1 className="text-4xl text-center text-white md:text-7xl font-Arimo font-bold z-20 pointer-events-none select-none">
        {title}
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
  );
}

// Same white section wrapper as your blog page
function Section({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex pt-[50px] w-full flex-col items-center justify-center bg-white px-6 pb-[120px]">
      {children}
    </div>
  );
}

export default function AdminPage() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const formTop = useRef<HTMLHeadingElement>(null);

  async function refresh() {
    setPosts(await Blog.getAllPosts());
  }

  useEffect(() => {
    Blog.isSignedIn().then((ok) => {
      setSignedIn(ok);
      if (ok) refresh().catch((e) => setError(e.message));
    });
  }, []);

  function startEdit(p: Post) {
    setEditingId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      content: p.content,
      published: p.published,
    });
    setError("");
    formTop.current?.scrollIntoView({ behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try {
      await Blog.signIn(String(fd.get("email")), String(fd.get("password")));
      setSignedIn(true);
      setError("");
      await refresh();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const input = {
      title: form.title,
      slug: slugify(form.title),
      content: form.content,
      published: form.published,
    };
    try {
      if (editingId) {
        await Blog.updatePost(editingId, input);
      } else {
        await Blog.createPost(input);
      }
      cancelEdit();
      await refresh();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function run(action: () => Promise<void>) {
    try {
      await action();
      setError("");
      await refresh();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  // Loading
  if (signedIn === null) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-between">
        <Hero title="ADMIN" />
        <Section>
          <p className="py-[30px] text-xl md:text-2xl text-center font-Anonymous_Pro font-bold text-black">
            Loading...
          </p>
        </Section>
      </main>
    );
  }

  // Login
  if (!signedIn) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-between">
        <Hero title="ADMIN LOGIN" />
        <Section>
          <form onSubmit={handleLogin} className="flex w-full max-w-sm flex-col gap-4">
            <input name="email" type="email" placeholder="Email" className={inputClass} />
            <input name="password" type="password" placeholder="Password" className={inputClass} />
            {error && <p className="font-Anonymous_Pro text-red-600">{error}</p>}
            <button className={buttonClass}>Sign in</button>
          </form>
        </Section>
      </main>
    );
  }

  // Signed in
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero title="BLOG ADMIN" />

      <Section>
        <div className="mb-10 flex w-full max-w-2xl items-center justify-between">
          <h2 ref={formTop} className="text-2xl md:text-4xl font-Arimo font-bold text-black">
            {editingId ? "EDIT POST" : "NEW POST"}
          </h2>
            <Link
                href="https://www.markdownguide.org/cheat-sheet/"
                target="_blank"
                className="font-Anonymous_Pro font-bold text-black underline"
            >
                Markdown Cheat Sheet
            </Link>
            <button
                onClick={async () => {
                await Blog.signOut();
                setSignedIn(false);
                cancelEdit();
                }}
                className="font-Anonymous_Pro font-bold text-black underline"
            >
                Sign out
            </button>
        </div>

        <form onSubmit={handleSubmit} className="mb-16 flex w-full max-w-2xl flex-col gap-4">
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Title"
            className={inputClass}
          />
          <textarea
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            placeholder="Write in [MARKDOWN]"
            rows={12}
            className={`${inputClass} font-mono`}
          />
          <label className="flex items-center gap-2 font-Anonymous_Pro font-bold text-black">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm({ ...form, published: e.target.checked })}
              className="h-5 w-5 accent-black"
            />
            Published
          </label>
          {error && <p className="font-Anonymous_Pro text-red-600">{error}</p>}
          <div className="flex gap-4">
            <button className={buttonClass}>{editingId ? "Save changes" : "Create post"}</button>
            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="border-2 border-black px-6 py-3 font-Arimo font-bold uppercase tracking-wide text-black"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <h2 className="mb-6 w-full max-w-2xl text-2xl md:text-4xl font-Arimo font-bold text-black">
          ALL POSTS
        </h2>
        <ul className="w-full max-w-2xl space-y-4">
          {posts.map((p) => (
            <li
              key={p.id}
              className={`flex flex-col gap-3 border-2 p-4 sm:flex-row sm:items-center sm:justify-between ${
                p.id === editingId ? "border-black bg-gray-100" : "border-black"
              }`}
            >
              <div>
                <p className="text-xl font-Arimo font-bold text-black">{p.title}</p>
                <p className="text-sm font-Anonymous_Pro text-gray-600">
                  /{p.slug} · {p.published ? "published" : "draft"}
                </p>
              </div>
              <div className="flex gap-4 font-Anonymous_Pro font-bold">
                <button onClick={() => startEdit(p)} className="text-black underline">
                  Edit
                </button>
                <button
                  onClick={() => run(() => Blog.setPublished(p.id, !p.published))}
                  className="text-black underline"
                >
                  {p.published ? "Unpublish" : "Publish"}
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete "${p.title}"?`)) {
                      if (p.id === editingId) cancelEdit();
                      run(() => Blog.deletePost(p.id));
                    }
                  }}
                  className="text-red-600 underline"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}