import { supabase } from "@/lib/supabase";

export type Post = {
  id: string;
  title: string;
  slug: string;
  content: string;
  published: boolean;
  created_at: string;
};

export function makePreview(markdown: string, maxLength = 160): string {
  const text = markdown
    .replace(/```[\s\S]*?```/g, "")          // code blocks
    .replace(/^#{1,6}\s.*$/gm, "")           // heading lines (# through ######)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")    // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links -> link text
    .replace(/[#>*_`~-]/g, "")               // markdown symbols
    .replace(/\s+/g, " ")                    // collapse whitespace/newlines
    .trim();

  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).replace(/\s+\S*$/, "") + "…";
}

export const Blog = {
  async getPosts(): Promise<Post[]> {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data ?? [];
  },

  async getPost(slug: string): Promise<Post | null> {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data;
  },
  
    async signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
  },

  async signOut() {
    await supabase.auth.signOut();
  },

  async isSignedIn(): Promise<boolean> {
    const { data } = await supabase.auth.getSession();
    return !!data.session;
  },

  async getAllPosts(): Promise<Post[]> {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data ?? [];
  },

  async createPost(input: {
    title: string;
    slug: string;
    content: string;
    published: boolean;
  }) {
    if (!input.title.trim()) throw new Error("Title is required.");
    if (!input.slug.trim()) throw new Error("Slug is required.");
    const { error } = await supabase.from("posts").insert(input);
    if (error) throw new Error(error.message);
  },

  async setPublished(id: string, published: boolean) {
    const { error } = await supabase.from("posts").update({ published }).eq("id", id);
    if (error) throw new Error(error.message);
  },

  async deletePost(id: string) {
    const { error } = await supabase.from("posts").delete().eq("id", id);
    if (error) throw new Error(error.message);
  },

  async updatePost(
    id: string,
    input: { title: string; slug: string; content: string; published: boolean }
  ) {
    if (!input.title.trim()) throw new Error("Title is required.");
    if (!input.slug.trim()) throw new Error("Slug is required.");
    const { error } = await supabase.from("posts").update(input).eq("id", id);
    if (error) throw new Error(error.message);
  },
};