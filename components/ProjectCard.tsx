import Link from 'next/link';
import { deleteProject } from '@/app/projects/actions';

interface ProjectCardProps {
    id?: number;
    title: string;
    description: string;
    technologies: string[];
    link?: string;
}

export default function ProjectCard({
    id,
    title,
    description,
    technologies,
    link,
}: ProjectCardProps) {
    return (
        <article className="p-4 border-l-5 border-[#173b55] bg-gray-50 rounded hover:shadow-lg">
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-gray-700 mb-3">{description}</p>
            {technologies.length > 0 && (
                <p className="text-sm text-gray-600">
                    <strong>Technologies:</strong> {technologies.join(", ")}
                </p>
            )}
            {link && (
                <p className="mt-2">
                    <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                    >
                        View Project
                    </a>
                </p>
            )}
            {id !== undefined && (
                <div className="mt-4 flex gap-3">
                    <Link
                        href={`/projects/${id}/edit`}
                        className="rounded border border-slate-400 px-3 py-1"
                    >
                        Edit
                    </Link>
                    <form action={deleteProject}>
                        <input type="hidden" name="id" value={id} />
                        <button
                            type="submit"
                            className="rounded border border-red-600 px-3 py-1 text-red-700"
                        >
                            Delete
                        </button>
                    </form>
                </div>
            )}
        </article>
    );
}