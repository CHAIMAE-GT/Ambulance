import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogArticleView } from "@/components/blog-article";
import { getBlogArticle } from "@/lib/blog";
import { pageMeta } from "@/lib/site";

export const Route = createFileRoute("/_site/blog/$slug")({
  loader: ({ params }) => {
    const article = getBlogArticle(params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [] };
    return pageMeta(loaderData.fr.seoTitle, loaderData.fr.description, `/blog/${loaderData.slug}`);
  },
  component: ArticlePage,
});

function ArticlePage() {
  const article = Route.useLoaderData();
  return <BlogArticleView content={article.fr} lang="fr" slug={article.slug} />;
}
