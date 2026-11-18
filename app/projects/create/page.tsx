import Link from 'next/link';
import CreateProjectForm from './create-project-form';

export default function CreateProjectPage() {
    return (
        <main>
            <h2 className="mb-6 text-3xl font-bold">Create Project</h2>
            <CreateProjectForm />
            <Link href="/projects" className="mt-4 inline-block rounded border px-4 py-2">
                Cancel
            </Link>
        </main>
    );
}
