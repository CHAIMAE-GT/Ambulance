import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogArticleView } from "@/components/blog-article";
import { getBlogArticle } from "@/lib/blog";
import { pageMeta } from "@/lib/site";

export const Route = createFileRoute("/_site/ar/blog/$slug")({
  loader: ({ params }) => {
    const article = getBlogArticle(params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [] };
    return pageMeta(loaderData.ar.seoTitle, loaderData.ar.description, `/ar/blog/${loaderData.slug}`);
  },
  component: ArticlePageAr,
});

function ArticlePageAr() {
  const article = Route.useLoaderData();
  return <BlogArticleView content={article.ar} lang="ar" slug={article.slug} />;
}
