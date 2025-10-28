<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = Auth::user()->projects()->latest()->get();

        return Inertia::render('projects', [  // Changed from 'Projects/Index' to 'projects'
        'projects' => $projects
    ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        Auth::user()->projects()->create($validated);

        return to_route('projects.index');
    }

    public function show(Project $project)
{
    // Ensure user owns the project
    if ($project->user_id !== Auth::id()) {
        abort(403);
    }

    $project->load('tasks');  // Eager load tasks

    return Inertia::render('Projects/Show', [
        'project' => $project,
    ]);
}
    
}