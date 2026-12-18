import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import {
  blogPosts,
  services,
  products,
  getBlogPostBySlug,
} from "@/lib/cms";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.seo.title,
    description: post.seo.description,
    keywords: post.seo.keywords,
    openGraph: {
      title: post.seo.title,
      description: post.seo.description,
      type: "article",
      images: [post.image],
    },
  };
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="py-24 max-w-4xl mx-auto px-4 text-sm text-[#556157]">
          Loading article...
        </div>
      }
    >
      <BlogPostContent params={params} />
    </Suspense>
  );
}

async function BlogPostContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = blogPosts.filter((b) =>
    post.relatedPostSlugs.includes(b.slug)
  );
  const relatedServices = services.filter((s) =>
    post.relatedServiceSlugs.includes(s.slug)
  );
  const relatedProducts = products.filter((p) =>
    post.relatedProductSlugs.includes(p.slug)
  );

  return (
    <>
      <article className="bg-white">
        <header className="bg-[#F7F9F4] border-b border-[#E1E8DC] py-12 lg:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="text-xs text-[#556157] mb-5 flex items-center gap-2">
              <Link href="/" className="hover:text-[#174D2A]">
                Home
              </Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-[#174D2A]">
                Blog
              </Link>
              <span>/</span>
              <span className="text-[#174D2A] font-semibold">{post.category}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3.5 py-1 rounded-full bg-[#174D2A] text-white text-xs font-semibold">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#556157]">
                <Clock className="w-3.5 h-3.5 text-[#2E7D32]" />
                {post.readTime}
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#10291B] leading-tight">
              {post.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#556157] leading-relaxed">
              {post.introduction}
            </p>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
          <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-[#E1E8DC]">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="font-heading text-2xl font-bold text-[#10291B]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-base text-[#242B25] leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5 pt-2">
                    {section.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-[#556157]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-1" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Linked Services & Products */}
          <div className="rounded-3xl bg-[#F7F9F4] border border-[#E1E8DC] p-6 sm:p-8 space-y-5">
            <h2 className="font-heading text-xl font-bold text-[#174D2A]">
              Explore Relevant UNIGROW Services &amp; Products
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {relatedServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#174D2A] text-white px-4 py-2 text-xs font-semibold hover:bg-[#2E7D32] transition-colors"
                >
                  <span>Service: {s.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
              {relatedProducts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E1E8DC] text-[#174D2A] hover:border-[#2E7D32] px-4 py-2 text-xs font-semibold transition-colors"
                >
                  <span>Product: {p.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="py-14 bg-[#F7F9F4] border-t border-[#E1E8DC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-bold text-[#10291B] mb-6">
              Related Gardening Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group rounded-2xl bg-white border border-[#E1E8DC] overflow-hidden flex flex-col sm:flex-row hover:shadow-md transition-all"
                >
                  <div className="relative sm:w-48 aspect-[16/10] sm:aspect-auto shrink-0">
                    <Image
                      src={rel.image}
                      alt={rel.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 200px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#2E7D32]">
                      {rel.category}
                    </span>
                    <h3 className="mt-1 font-heading font-bold text-base text-[#10291B] group-hover:text-[#174D2A]">
                      {rel.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#556157] line-clamp-2">
                      {rel.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
