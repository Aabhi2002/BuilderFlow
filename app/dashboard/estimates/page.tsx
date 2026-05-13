'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Search,
    Plus,
    FileText,
    DollarSign,
    Calendar,
    User,
    Filter
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const mockEstimates = [
    {
        id: 'EST-2024-001',
        clientName: 'Sarah Johnson',
        projectType: 'Kitchen Remodel',
        value: '$42,500',
        status: 'approved',
        date: '2024-01-15',
        lastUpdated: '2 days ago'
    },
    {
        id: 'EST-2024-002',
        clientName: 'Michael Chen',
        projectType: 'Bathroom Renovation',
        value: '$21,800',
        status: 'sent',
        date: '2024-01-18',
        lastUpdated: '1 day ago'
    },
    {
        id: 'EST-2024-003',
        clientName: 'David Martinez',
        projectType: 'Deck Installation',
        value: '$15,200',
        status: 'draft',
        date: '2024-01-20',
        lastUpdated: '3 hours ago'
    },
    {
        id: 'EST-2024-004',
        clientName: 'Emily Rodriguez',
        projectType: 'Basement Finishing',
        value: '$52,000',
        status: 'sent',
        date: '2024-01-19',
        lastUpdated: '5 hours ago'
    },
    {
        id: 'EST-2024-005',
        clientName: 'James Wilson',
        projectType: 'Roofing Replacement',
        value: '$18,500',
        status: 'approved',
        date: '2024-01-14',
        lastUpdated: '3 days ago'
    },
    {
        id: 'EST-2024-006',
        clientName: 'Lisa Anderson',
        projectType: 'Home Addition',
        value: '$102,500',
        status: 'pending',
        date: '2024-01-21',
        lastUpdated: '1 hour ago'
    },
    {
        id: 'EST-2024-007',
        clientName: 'Robert Taylor',
        projectType: 'Landscape Upgrade',
        value: '$10,200',
        status: 'approved',
        date: '2024-01-12',
        lastUpdated: '5 days ago'
    },
    {
        id: 'EST-2024-008',
        clientName: 'Jennifer Lee',
        projectType: 'Kitchen Remodel',
        value: '$33,800',
        status: 'draft',
        date: '2024-01-22',
        lastUpdated: '30 minutes ago'
    }
];

const statusConfig = {
    draft: { label: 'Draft', color: 'bg-slate-100 text-slate-700' },
    sent: { label: 'Sent', color: 'bg-blue-100 text-blue-700' },
    pending: { label: 'Pending', color: 'bg-orange-100 text-orange-700' },
    approved: { label: 'Approved', color: 'bg-green-100 text-green-700' }
};

export default function EstimatesPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('all');

    const filteredEstimates = mockEstimates.filter(estimate => {
        const matchesSearch = estimate.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            estimate.projectType.toLowerCase().includes(searchQuery.toLowerCase()) ||
            estimate.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = activeFilter === 'all' || estimate.status === activeFilter;
        return matchesSearch && matchesFilter;
    });

    const stats = [
        { label: 'Total Estimates', value: mockEstimates.length, icon: FileText, color: 'text-blue-600' },
        { label: 'Total Value', value: '$296.5K', icon: DollarSign, color: 'text-green-600' },
        { label: 'Approved', value: mockEstimates.filter(e => e.status === 'approved').length, icon: Calendar, color: 'text-emerald-600' },
        { label: 'Pending', value: mockEstimates.filter(e => e.status === 'sent' || e.status === 'pending').length, icon: User, color: 'text-orange-600' }
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Estimates</h1>
                    <p className="text-slate-600 mt-1">Manage and track all project estimates</p>
                </div>
                <Link href="/dashboard">
                    <Button size="lg" className="gap-2">
                        <Plus className="w-5 h-5" />
                        Create Estimate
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
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
                                        <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                                    </div>
                                    <div className={`w-12 h-12 rounded-lg bg-slate-50 flex items-center justify-center ${stat.color}`}>
                                        <stat.icon className="w-6 h-6" />
                                    </div>
                                </div>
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
                                placeholder="Search estimates by client, project, or ID..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <div className="flex gap-2">
                            {['all', 'draft', 'sent', 'pending', 'approved'].map((filter) => (
                                <Button
                                    key={filter}
                                    variant={activeFilter === filter ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => setActiveFilter(filter)}
                                    className="capitalize"
                                >
                                    {filter}
                                </Button>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Estimates Table */}
            <Card>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-slate-50 border-b border-slate-200">
                                <tr>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Estimate ID</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Client</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Project Type</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Value</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Status</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Last Updated</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredEstimates.map((estimate, index) => (
                                    <motion.tr
                                        key={estimate.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.2, delay: index * 0.03 }}
                                        className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                                    >
                                        <td className="py-4 px-6">
                                            <span className="font-mono text-sm font-medium text-slate-900">{estimate.id}</span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white text-xs font-semibold">
                                                    {estimate.clientName.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <span className="font-medium text-slate-900">{estimate.clientName}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-slate-700">{estimate.projectType}</td>
                                        <td className="py-4 px-6">
                                            <span className="font-semibold text-slate-900">{estimate.value}</span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <Badge className={statusConfig[estimate.status as keyof typeof statusConfig].color}>
                                                {statusConfig[estimate.status as keyof typeof statusConfig].label}
                                            </Badge>
                                        </td>
                                        <td className="py-4 px-6 text-sm text-slate-600">{estimate.lastUpdated}</td>
                                        <td className="py-4 px-6">
                                            <Button variant="outline" size="sm">
                                                View
                                            </Button>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {filteredEstimates.length === 0 && (
                        <div className="text-center py-12">
                            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                            <p className="text-slate-600">No estimates found</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
