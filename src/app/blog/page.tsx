import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Blog | Rahil Sharma",
  description: "Thoughts on software engineering, systems design, and technology.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Blog</h1>
        <p className="text-gray-500">
          Thoughts on software engineering, systems design, and technology.
        </p>
      </div>

      {posts.length === 0 ? (
        <p className="text-gray-400 text-sm">No posts yet. Check back soon.</p>
      ) : (
        <div className="divide-y divide-gray-100">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block py-8 hover:no-underline"
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                    {post.title}
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed">{post.excerpt}</p>
                </div>
                <time className="text-xs text-gray-400 shrink-0 mt-1">{post.date}</time>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
