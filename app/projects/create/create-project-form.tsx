'use client';

import { useActionState } from 'react';
import { createProject, type State } from '@/app/projects/actions';

const initialState: State = { message: null, errors: {} };

export default function CreateProjectForm() {
    const [state, formAction, isPending] = useActionState(createProject, initialState);

    return (
        <form action={formAction} className="max-w-2xl space-y-5">
            <div>
                <label htmlFor="title" className="mb-1 block font-semibold">Project Title</label>
                <input
                    id="title"
                    name="title"
                    type="text"
                    required
                    minLength={3}
                    maxLength={200}
                    aria-describedby="title-error"
                    className="w-full rounded border border-slate-300 px-3 py-2"
                />
                <div id="title-error" aria-live="polite" aria-atomic="true">
                    {state.errors?.title?.map(error => (
                        <p key={error} className="mt-1 text-sm text-red-600">{error}</p>
                    ))}
                </div>
            </div>

            <div>
                <label htmlFor="description" className="mb-1 block font-semibold">Description</label>
                <textarea
                    id="description"
                    name="description"
                    required
                    minLength={20}
                    maxLength={2000}
                    rows={5}
                    aria-describedby="description-error"
                    className="w-full rounded border border-slate-300 px-3 py-2"
                />
                <div id="description-error" aria-live="polite" aria-atomic="true">
                    {state.errors?.description?.map(error => (
                        <p key={error} className="mt-1 text-sm text-red-600">{error}</p>
                    ))}
                </div>
            </div>

            <div>
                <label htmlFor="technologies" className="mb-1 block font-semibold">
                    Technologies
                </label>
                <input
                    id="technologies"
                    name="technologies"
                    type="text"
                    required
                    aria-describedby="technologies-error"
                    placeholder="Next.js, TypeScript, PostgreSQL"
                    className="w-full rounded border border-slate-300 px-3 py-2"
                />
                <div id="technologies-error" aria-live="polite" aria-atomic="true">
                    {state.errors?.technologies?.map(error => (
                        <p key={error} className="mt-1 text-sm text-red-600">{error}</p>
                    ))}
                </div>
                <p className="mt-1 text-sm text-slate-600">Separate technologies with commas.</p>
            </div>

            <div>
                <label htmlFor="yearCompleted" className="mb-1 block font-semibold">
                    Year Completed
                </label>
                <input
                    id="yearCompleted"
                    name="yearCompleted"
                    type="number"
                    required
                    min="2000"
                    max={new Date().getFullYear()}
                    aria-describedby="yearCompleted-error"
                    className="w-full rounded border border-slate-300 px-3 py-2"
                />
                <div id="yearCompleted-error" aria-live="polite" aria-atomic="true">
                    {state.errors?.yearCompleted?.map(error => (
                        <p key={error} className="mt-1 text-sm text-red-600">{error}</p>
                    ))}
                </div>
            </div>

            {state.message ? (
                <p className="text-sm text-red-600" aria-live="polite">{state.message}</p>
            ) : null}

            <button
                type="submit"
                disabled={isPending}
                className="rounded-md bg-[#173b55] px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isPending ? 'Saving...' : 'Save Project'}
            </button>
        </form>
    );
}
