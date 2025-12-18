import React from 'react';

export default function ProjectCard({ image, title, description }) {
	return (
		<article className="bg-white rounded-lg shadow-md overflow-hidden">
			<img src={image} alt={title} className="w-full h-48 object-cover" />
			<div className="p-4">
				<h3 className="text-xl font-semibold mb-2 text-blue-600">{title}</h3>
				<p className="text-gray-600 text-sm">{description}</p>
			</div>
		</article>
	);
}
