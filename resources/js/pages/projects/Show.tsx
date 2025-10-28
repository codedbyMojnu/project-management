import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import React from 'react';

interface Task {
    id: number;
    name: string;
    status: 'incomplete' | 'in-progress' | 'complete';
}

interface Project {
    id: number;
    name: string;
    description?: string;
    tasks: Task[];
}

interface Props {
    project: Project;
}

export default function Show({ project }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(`/project/${project.id}/tasks`, {
            onSuccess: () => reset(),
        });
    };

    const incompleteTasks = project.tasks.filter(
        (t) => t.status === 'incomplete',
    );
    const inProgressTasks = project.tasks.filter(
        (t) => t.status === 'in-progress',
    );
    const completeTasks = project.tasks.filter((t) => t.status === 'complete');

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Projects', href: '/projects' },
        { title: project.name, href: `/project/${project.id}` },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={project.name} />
            <div className="p-6">
                <h1 className="mb-4 text-2xl font-bold">{project.name}</h1>
                {project.description && <p>{project.description}</p>}

                <form onSubmit={submit} className="mb-6">
                    <input
                        type="text"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        placeholder="Task Name"
                        className="mr-2 border p-2"
                        required
                    />
                    {errors.name && (
                        <div className="text-red-500">{errors.name}</div>
                    )}
                    <button
                        type="submit"
                        className="bg-blue-500 p-2 text-white"
                        disabled={processing}
                    >
                        Add Task
                    </button>
                </form>

                <div className="grid grid-cols-3 gap-4">
                    <div>
                        <h2 className="font-bold">Incomplete</h2>
                        <ul>
                            {incompleteTasks.map((task) => (
                                <li key={task.id}>{task.name}</li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-bold">In Progress</h2>
                        <ul>
                            {inProgressTasks.map((task) => (
                                <li key={task.id}>{task.name}</li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-bold">Complete</h2>
                        <ul>
                            {completeTasks.map((task) => (
                                <li key={task.id}>{task.name}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
