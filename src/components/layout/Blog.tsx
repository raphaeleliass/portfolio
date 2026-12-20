import { use } from "react";
import type { TypeBlogPost } from "@/types";
import { Reveal, RevealItem, RevealList } from "../motion/reveal";
import MotionArrow from "../ui/motion-arrow";

const blogUrl = "https://rapha-codes.vercel.app";

// "jan 2026" rather than pt-BR's "jan. de 2026": the label face is set in caps, where the extra marks read as noise.
function formatPostMonth(isoDate: string) {
	const date = new Date(isoDate);
	const monthName = date
		.toLocaleDateString("pt-BR", { month: "short" })
		.replace(".", "");
	return `${monthName} ${date.getFullYear()}`;
}

export default function Blog({
	postsData,
}: {
	postsData: Promise<TypeBlogPost[]>;
}) {
	const latestPosts = use(postsData).slice(0, 2);
	return (
		<section id="artigos" className="band" aria-labelledby="blog-title">
			<Reveal as="h2" id="blog-title">
				Blog
			</Reveal>
			<Reveal as="p" className="section-text" delay={0.08}>
				No Rapha Codes, escrevo sobre o que aprendo desenvolvendo meus projetos.
			</Reveal>
			<RevealList className="link-rows">
				{latestPosts.map((post) => (
					<RevealItem key={post.id}>
						<a
							href={`${blogUrl}/post/${encodeURIComponent(post.id)}`}
							target="_blank"
							rel="noopener noreferrer"
						>
							<span className="row-title">{post.title}</span>
							<time className="row-meta" dateTime={post.createdAt}>
								{formatPostMonth(post.createdAt)}
							</time>
							<MotionArrow />
							<span className="sr-only"> (nova aba)</span>
						</a>
					</RevealItem>
				))}
				<RevealItem>
					<a href={blogUrl} target="_blank" rel="noopener noreferrer">
						<span className="row-title">Todos os artigos</span>
						<span className="row-meta">rapha-codes.vercel.app</span>
						<MotionArrow />
						<span className="sr-only"> (nova aba)</span>
					</a>
				</RevealItem>
			</RevealList>
		</section>
	);
}
