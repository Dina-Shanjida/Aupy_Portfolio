import { Calendar, Clock, Tag } from "lucide-react";

interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
}

const Blog = () => {
  const posts: BlogPost[] = [
    {
      title: "Building Scalable React Applications",
      excerpt:
        "Learn best practices for structuring large-scale React applications with proper component architecture, state management, and performance optimization techniques.",
      date: "March 15, 2025",
      readTime: "8 min read",
      category: "React",
    },
    {
      title: "Understanding TypeScript Generics",
      excerpt:
        "A deep dive into TypeScript generics and how they can help you write more reusable and type-safe code. Includes practical examples and common use cases.",
      date: "March 8, 2025",
      readTime: "6 min read",
      category: "TypeScript",
    },
    {
      title: "Modern CSS Techniques for 2025",
      excerpt:
        "Explore the latest CSS features including container queries, cascade layers, and new color functions that are changing how we style web applications.",
      date: "March 1, 2025",
      readTime: "5 min read",
      category: "CSS",
    },
    {
      title: "Mastering Git Workflows",
      excerpt:
        "Improve your development workflow with advanced Git techniques, branching strategies, and collaboration best practices for team environments.",
      date: "February 22, 2025",
      readTime: "7 min read",
      category: "Git",
    },
    {
      title: "API Design Best Practices",
      excerpt:
        "Design RESTful APIs that are intuitive, scalable, and maintainable. Learn about versioning, authentication, error handling, and documentation.",
      date: "February 15, 2025",
      readTime: "10 min read",
      category: "Backend",
    },
    {
      title: "Introduction to Web Performance",
      excerpt:
        "Optimize your web applications for speed and efficiency. Cover topics like code splitting, lazy loading, caching strategies, and Core Web Vitals.",
      date: "February 8, 2025",
      readTime: "9 min read",
      category: "Performance",
    },
  ];

  return (
    <div className="min-h-screen py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            Blog
          </h1>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Thoughts, tutorials, and insights on web development and technology
          </p>
        </div>

        <div className="space-y-6">
          {posts.map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-lg border border-neutral-200 hover:border-neutral-300 transition-all hover:shadow-md group cursor-pointer"
            >
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-neutral-600">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={16} />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={16} />
                    <span>{post.readTime}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Tag size={16} />
                    <span className="px-2 py-0.5 bg-neutral-100 text-neutral-700 rounded">
                      {post.category}
                    </span>
                  </div>
                </div>

                <h2 className="text-2xl font-semibold text-neutral-900 mb-3 group-hover:text-neutral-700 transition-colors">
                  {post.title}
                </h2>

                <p className="text-neutral-600 leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                <button className="text-neutral-900 font-medium hover:text-neutral-700 transition-colors inline-flex items-center gap-1 group">
                  Read More
                  <span className="group-hover:translate-x-1 transition-transform inline-block">
                    →
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
