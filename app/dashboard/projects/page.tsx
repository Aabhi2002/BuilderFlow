'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Search,
    Plus,
    Home,
    Clock,
    CheckCircle2,
    AlertCircle,
    TrendingUp
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const mockProjects = [
    {
        id: 'PRJ-001',
        name: 'Modern Kitchen Renovation',
        client: 'Sarah Johnson',
        progress: 75,
        deadline: 'Feb 28, 2024',
        budget: '$42,500',
        spent: '$31,875',
        status: 'active',
        daysLeft: 12
    },
    {
        id: 'PRJ-002',
        name: 'Master Bathroom Remodel',
        client: 'Michael Chen',
        progress: 45,
        deadline: 'Mar 15, 2024',
        budget: '$21,800',
        spent: '$9,810',
        status: 'in-progress',
        daysLeft: 27
    },
    {
        id: 'PRJ-003',
        name: 'Composite Deck Build',
        client: 'David Martinez',
        progress: 90,
        deadline: 'Feb 10, 2024',
        budget: '$15,200',
        spent: '$13,680',
        status: 'active',
        daysLeft: -6
    },
    {
        id: 'PRJ-004',
        name: 'Basement Entertainment Room',
        client: 'Emily Rodriguez',
        progress: 30,
        deadline: 'Apr 20, 2024',
        budget: '$52,000',
        spent: '$15,600',
        status: 'in-progress',
        daysLeft: 63
    },
    {
        id: 'PRJ-005',
        name: 'Roof Replacement',
        client: 'James Wilson',
        progress: 100,
        deadline: 'Jan 25, 2024',
        budget: '$18,500',
        spent: '$18,200',
        status: 'completed',
        daysLeft: -11
    },
    {
        id: 'PRJ-006',
        name: 'Second Story Addition',
        client: 'Lisa Anderson',
        progress: 15,
        deadline: 'Jun 30, 2024',
        budget: '$102,500',
        spent: '$15,375',
        status: 'in-progress',
        daysLeft: 134
    },
    {
        id: 'PRJ-007',
        name: 'Front & Back Landscaping',
        client: 'Robert Taylor',
        progress: 100,
        deadline: 'Jan 20, 2024',
        budget: '$10,200',
        spent: '$10,050',
        status: 'completed',
        daysLeft: -16
    },
    {
        id: 'PRJ-008',
        name: 'Kitchen Cabinet Refresh',
        client: 'Jennifer Lee',
        progress: 60,
        deadline: 'Feb 25, 2024',
        budget: '$33,800',
        spent: '$20,280',
        status: 'active',
        daysLeft: 9
    }
];

const statusConfig = {
    active: { label: 'Active', color: 'bg-blue-100 text-blue-700', icon: TrendingUp },
    'in-progress': { label: 'In Progress', color: 'bg-purple-100 text-purple-700', icon: Clock },
    delayed: { label: 'Delayed', color: 'bg-red-100 text-red-700', icon: AlertCircle },
    completed: { label: 'Completed', color: 'bg-green-100 text-green-700', icon: CheckCircle2 }
};

export default function ProjectsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('all');

    const filteredProjects = mockProjects.filter(project => {
        const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = activeFilter === 'all' || project.status === activeFilter;
        return matchesSearch && matchesFilter;
    });

    const stats = [
        { label: 'Active Projects', value: mockProjects.filter(p => p.status === 'active').length, color: 'text-blue-600' },
        { label: 'In Progress', value: mockProjects.filter(p => p.status === 'in-progress').length, color: 'text-purple-600' },
        { label: 'Completed', value: mockProjects.filter(p => p.status === 'completed').length, color: 'text-green-600' },
        { label: 'Total Budget', value: '$296.5K', color: 'text-emerald-600' }
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Projects</h1>
                    <p className="text-slate-600 mt-1">Track and manage all active projects</p>
                </div>
                <Link href="/dashboard">
                    <Button size="lg" className="gap-2">
                        <Plus className="w-5 h-5" />
                        New Project
                    </Button>
                </Link>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                        <Card>
                            <CardContent className="p-6">
                                <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
                                <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Filters and Search */}
            <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                            <Input
                                placeholder="Search projects by name, client, or ID..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <div className="flex gap-2">
                            {['all', 'active', 'in-progress', 'completed'].map((filter) => (
                                <Button
                                    key={filter}
                                    variant={activeFilter === filter ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => setActiveFilter(filter)}
                                    className="capitalize"
                                >
                                    {filter === 'in-progress' ? 'In Progress' : filter}
                                </Button>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredProjects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                        <Card className="hover:shadow-lg transition-shadow duration-200">
                            <CardContent className="p-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Home className="w-5 h-5 text-blue-600" />
                                            <h3 className="font-bold text-lg text-slate-900">{project.name}</h3>
                                        </div>
                                        <p className="text-sm text-slate-600">{project.client}</p>
                                    </div>
                                    <Badge className={statusConfig[project.status as keyof typeof statusConfig].color}>
                                        {statusConfig[project.status as keyof typeof statusConfig].label}
                                    </Badge>
                                </div>

                                {/* Progress Bar */}
                                <div className="mb-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-slate-700">Progress</span>
                                        <span className="text-sm font-bold text-slate-900">{project.progress}%</span>
                                    </div>
                                    <div className="w-full bg-slate-200 rounded-full h-2.5">
                                        <div
                                            className={`h-2.5 rounded-full transition-all duration-500 ${project.progress === 100 ? 'bg-green-600' :
                                                    project.progress >= 75 ? 'bg-blue-600' :
                                                        project.progress >= 50 ? 'bg-purple-600' :
                                                            'bg-orange-600'
                                                }`}
                                            style={{ width: `${project.progress}%` }}
                                        ></div>
                                    </div>
                                </div>

                                {/* Project Details */}
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <p className="text-xs text-slate-500 mb-1">Budget</p>
                                        <p className="font-semibold text-slate-900">{project.budget}</p>
                                        <p className="text-xs text-slate-600">Spent: {project.spent}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 mb-1">Deadline</p>
                                        <p className="font-semibold text-slate-900">{project.deadline}</p>
                                        <p className={`text-xs ${project.daysLeft < 0 ? 'text-red-600' : project.daysLeft < 7 ? 'text-orange-600' : 'text-green-600'}`}>
                                            {project.daysLeft < 0 ? `${Math.abs(project.daysLeft)} days overdue` : `${project.daysLeft} days left`}
                                        </p>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2 pt-4 border-t border-slate-200">
                                    <Button variant="outline" size="sm" className="flex-1">
                                        View Details
                                    </Button>
                                    <Button variant="outline" size="sm" className="flex-1">
                                        Update Progress
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {filteredProjects.length === 0 && (
                <Card>
                    <CardContent className="p-12 text-center">
                        <Home className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                        <p className="text-slate-600">No projects found</p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
