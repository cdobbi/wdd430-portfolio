import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjectById } from '@/lib/projects-db';
import { updateProject } from '../../actions';

export default async function EditProjectPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const projectId = Number(id);
    if (!/^\d+$/.test(id) || !Number.isSafeInteger(projectId) || projectId < 1) {
        notFound();
    }

    const project = await getProjectById(projectId);
    if (!project) {
        notFound();
    }

    const updateProjectWithId = updateProject.bind(null, projectId);

    return (
        <main>
            <h2 className="mb-6 text-3xl font-bold">Edit Project</h2>
            <form action={updateProjectWithId} className="max-w-2xl space-y-5">
                <div>
                    <label htmlFor="title" className="mb-1 block font-semibold">Title</label>
                    <input
                        id="title"
                        name="title"
                        required
                        maxLength={200}
                        defaultValue={project.title}
                        className="w-full rounded border border-slate-300 px-3 py-2"
                    />
                </div>
                <div>
                    <label htmlFor="description" className="mb-1 block font-semibold">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        required
                        maxLength={2000}
                        rows={5}
                        defaultValue={project.description}
                        className="w-full rounded border border-slate-300 px-3 py-2"
                    />
                </div>
                <div>
                    <label htmlFor="technologies" className="mb-1 block font-semibold">
                        Technologies
                    </label>
                    <input
                        id="technologies"
                        name="technologies"
                        defaultValue={project.technologies.join(', ')}
                        className="w-full rounded border border-slate-300 px-3 py-2"
                    />
                    <p className="mt-1 text-sm text-slate-600">Separate technologies with commas.</p>
                </div>
                <div className="flex gap-3">
                    <button
                        type="submit"
                        className="rounded bg-[#173b55] px-4 py-2 font-semibold text-white"
                    >
                        Update Project
                    </button>
                    <Link href="/projects" className="rounded border px-4 py-2">
                        Cancel
                    </Link>
                </div>
            </form>
        </main>
    );
}
