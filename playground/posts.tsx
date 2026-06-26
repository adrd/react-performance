import { memo, useDeferredValue, useState } from 'react'
import {
	generateGradient,
	getMatchingPosts,
	type BlogPost,
} from '#shared/blog-posts.tsx'
import { getQueryParam, useSearchParams } from './params'
import { ButtonWithTooltip } from './tooltip'

export function MatchingPosts() {
	console.log(`MatchingPosts start executing`)
	
	const [searchParams] = useSearchParams()
	const query = getQueryParam(searchParams)
	// 🐨 make a deferredQuery with useDeferredValue
	const deferredQuery = useDeferredValue(query)
	// 🐨 pass the deferredQuery to getMatchingPosts here
	// so React can defer the Cards we render with the matching posts.
	const matchingPosts = getMatchingPosts(deferredQuery)
	
	console.log(`MatchingPosts start rendering`)

	return (
		<ul className="post-list">
			{matchingPosts.map((post) => (
				<Card key={post.id} post={post} />
			))}
		</ul>
	)
}

// 🐨 wrap this in memo
const Card = memo(function Card({ post }: { post: BlogPost }) {
	console.log(`Card start executing`)
	
	const [isFavorited, setIsFavorited] = useState(false)
	
	console.log(`Card start rendering`)

	return (
		<li>
			{isFavorited ? (
				<ButtonWithTooltip
					tooltipContent="Remove favorite"
					onClick={() => setIsFavorited(false)}
				>
					❤️
				</ButtonWithTooltip>
			) : (
				<ButtonWithTooltip
					tooltipContent="Add favorite"
					onClick={() => setIsFavorited(true)}
				>
					🤍
				</ButtonWithTooltip>
			)}
			<div
				className="post-image"
				style={{ background: generateGradient(post.id) }}
			/>
			<a
				href={post.id}
				onClick={(event) => {
					event.preventDefault()
					alert(`Great! Let's go to ${post.id}!`)
				}}
			>
				<h2>{post.title}</h2>
				<p>{post.description}</p>
			</a>
			{post.title.split('').map((c, index) => (
				<SlowThing key={index} />
			))}
		</li>
	)
})

function SlowThing() {
	// This artificially slows down rendering
	const now = performance.now()
	
	while (performance.now() - now < 0.01) {
		// Do nothing for a bit...
	}

	return null
}
