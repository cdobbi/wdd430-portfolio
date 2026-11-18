'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import {
    createProjectRecord,
    deleteProjectRecord,
    updateProjectRecord,
} from '@/lib/projects-db';

const ProjectFormSchema = z.object({
    title: z.string().trim().min(1, 'Title is required').max(200, 'Title is too long'),
    description: z.string().trim().min(1, 'Description is required').max(2000, 'Description is too long'),
    technologies: z.array(z.string().trim().min(1)).max(50, 'Too many technologies'),
});

const CreateProjectSchema = z.object({
    title: z.string().trim().min(3, 'Title must be at least 3 characters.').max(200, 'Title is too long'),
    description: z.string().trim().min(20, 'Description must be at least 20 characters.').max(2000, 'Description is too long'),
    technologies: z.string().trim().min(2, 'Add at least one technology.'),
    yearCompleted: z.coerce
        .number()
        .int('Year must be a whole number.')
        .min(2000, 'Year must be 2000 or later.')
        .max(new Date().getFullYear(), `Year cannot be greater than ${new Date().getFullYear()}.`),
});

export type State = {
    errors?: {
        title?: string[];
        description?: string[];
        technologies?: string[];
        yearCompleted?: string[];
    };
    message?: string | null;
};

function parseProjectForm(formData: FormData) {
    const technologiesValue = formData.get('technologies');
    const technologies = typeof technologiesValue === 'string'
        ? technologiesValue.split(',').map(technology => technology.trim()).filter(Boolean)
        : [];

    return ProjectFormSchema.safeParse({
        title: formData.get('title'),
        description: formData.get('description'),
        technologies,
    });
}

export async function createProject(
    prevState: State,
    formData: FormData
): Promise<State> {
    const technologies = formData.get('technologies');
    const parsed = CreateProjectSchema.safeParse({
        title: formData.get('title'),
        description: formData.get('description'),
        technologies: typeof technologies === 'string' ? technologies : '',
        yearCompleted: formData.get('yearCompleted'),
    });
    if (!parsed.success) {
        return {
            errors: parsed.error.flatten().fieldErrors,
            message: 'Missing or invalid fields. Failed to create project.',
        };
    }

    const projectTechnologies = parsed.data.technologies
        .split(',')
        .map(technology => technology.trim())
        .filter(Boolean);

    await createProjectRecord(
        parsed.data.title,
        parsed.data.description,
        projectTechnologies,
        parsed.data.yearCompleted
    );
    revalidatePath('/projects');
    redirect('/projects');
}

export async function updateProject(id: number, formData: FormData): Promise<void> {
    if (!Number.isSafeInteger(id) || id < 1) {
        throw new Error('Invalid project ID');
    }

    const parsed = parseProjectForm(formData);
    if (!parsed.success) {
        throw new Error('Invalid project form data');
    }

    const project = await updateProjectRecord(
        id,
        parsed.data.title,
        parsed.data.description,
        parsed.data.technologies
    );
    if (!project) {
        throw new Error('Project not found');
    }

    revalidatePath('/projects');
    revalidatePath(`/projects/${id}/edit`);
    redirect('/projects');
}

export async function deleteProject(formData: FormData): Promise<void> {
    const idValue = formData.get('id');
    const id = typeof idValue === 'string' ? Number(idValue) : NaN;
    if (!Number.isSafeInteger(id) || id < 1) {
        throw new Error('Invalid project ID');
    }

    await deleteProjectRecord(id);
    revalidatePath('/projects');
}
