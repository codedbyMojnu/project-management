// filepath: resources/js/pages/projects.tsx
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
    {
        title: 'Projects',
        href: '/projects',
    },
];

interface Project {
    id: number;
    name: string;
    description?: string;
}

interface Props {
    projects: Project[];
}

export default function Projects({ projects }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        description: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/projects', {
            onSuccess: () => reset(),
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Projects" />
            <div className="p-6">
                <h1 className="mb-4 text-2xl font-bold">Projects</h1>

                {/* Add Project Form */}
                <form onSubmit={submit} className="mb-6">
                    <input
                        type="text"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        placeholder="Project Name"
                        className="mr-2 border p-2"
                        required
                    />
                    <textarea
                        value={data.description}
                        onChange={(e) => setData('description', e.target.value)}
                        placeholder="Description (optional)"
                        className="mr-2 border p-2"
                    />
                    {errors.name && (
                        <div className="text-red-500">{errors.name}</div>
                    )}
                    <button
                        type="submit"
                        className="bg-blue-500 p-2 text-white"
                        disabled={processing}
                    >
                        Add Project
                    </button>
                </form>

                {/* Project List */}
                <ul>
                    {projects.map((project) => (
                        <li key={project.id} className="border-b p-2">
                            <strong>{project.name}</strong>
                            {project.description && (
                                <p>{project.description}</p>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </AppLayout>
    );
}
