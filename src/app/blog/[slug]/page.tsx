import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/MdxComponents";

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Rahil Sharma`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-gray-900 transition-colors mb-12"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Blog
      </Link>

      <header className="mb-10">
        <time className="text-xs font-medium tracking-widest uppercase text-blue-500">
          {post.date}
        </time>
        <h1
          className="mt-3 mb-5 leading-tight text-gray-900"
          style={{ fontFamily: "var(--font-lora), Georgia, serif", fontSize: "2.25rem", fontWeight: 700 }}
        >
          {post.title}
        </h1>
        <p className="text-gray-500 text-lg leading-relaxed border-l-4 border-blue-100 pl-4">
          {post.excerpt}
        </p>
      </header>

      <div className="flex items-center gap-3 mb-10">
        <div className="h-px flex-1 bg-gray-100" />
        <span className="text-gray-300 text-xs">✦</span>
        <div className="h-px flex-1 bg-gray-100" />
      </div>

      <article className="prose prose-gray max-w-none prose-lg prose-headings:font-serif prose-p:leading-8 prose-p:text-gray-700 prose-p:font-sans">
        <MDXRemote source={post.content} components={mdxComponents} />
      </article>

      <div className="mt-16 pt-8 border-t border-gray-100">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-blue-600 font-medium hover:underline"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to all posts
        </Link>
      </div>
    </div>
  );
}
