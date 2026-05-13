'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Search,
    Plus,
    DollarSign,
    FileText,
    Clock,
    CheckCircle2,
    AlertTriangle,
    Download
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const mockInvoices = [
    {
        id: 'INV-2024-001',
        client: 'Sarah Johnson',
        project: 'Kitchen Remodel',
        amount: '$42,500',
        dueDate: 'Feb 15, 2024',
        issueDate: 'Jan 15, 2024',
        status: 'paid',
        paidDate: 'Feb 10, 2024'
    },
    {
        id: 'INV-2024-002',
        client: 'Michael Chen',
        project: 'Bathroom Renovation',
        amount: '$21,800',
        dueDate: 'Feb 28, 2024',
        issueDate: 'Jan 28, 2024',
        status: 'pending',
        paidDate: null
    },
    {
        id: 'INV-2024-003',
        client: 'David Martinez',
        project: 'Deck Installation',
        amount: '$15,200',
        dueDate: 'Feb 05, 2024',
        issueDate: 'Jan 05, 2024',
        status: 'overdue',
        paidDate: null
    },
    {
        id: 'INV-2024-004',
        client: 'Emily Rodriguez',
        project: 'Basement Finishing',
        amount: '$52,000',
        dueDate: 'Mar 10, 2024',
        issueDate: 'Feb 10, 2024',
        status: 'pending',
        paidDate: null
    },
    {
        id: 'INV-2024-005',
        client: 'James Wilson',
        project: 'Roofing Replacement',
        amount: '$18,500',
        dueDate: 'Jan 30, 2024',
        issueDate: 'Jan 01, 2024',
        status: 'paid',
        paidDate: 'Jan 28, 2024'
    },
    {
        id: 'INV-2024-006',
        client: 'Lisa Anderson',
        project: 'Home Addition',
        amount: '$102,500',
        dueDate: 'Mar 20, 2024',
        issueDate: 'Feb 20, 2024',
        status: 'pending',
        paidDate: null
    },
    {
        id: 'INV-2024-007',
        client: 'Robert Taylor',
        project: 'Landscape Upgrade',
        amount: '$10,200',
        dueDate: 'Jan 25, 2024',
        issueDate: 'Dec 25, 2023',
        status: 'paid',
        paidDate: 'Jan 22, 2024'
    },
    {
        id: 'INV-2024-008',
        client: 'Jennifer Lee',
        project: 'Kitchen Remodel',
        amount: '$33,800',
        dueDate: 'Feb 20, 2024',
        issueDate: 'Jan 20, 2024',
        status: 'pending',
        paidDate: null
    }
];

const statusConfig = {
    paid: { label: 'Paid', color: 'bg-green-100 text-green-700', icon: CheckCircle2 },
    pending: { label: 'Pending', color: 'bg-blue-100 text-blue-700', icon: Clock },
    overdue: { label: 'Overdue', color: 'bg-red-100 text-red-700', icon: AlertTriangle }
};

export default function InvoicesPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('all');

    const filteredInvoices = mockInvoices.filter(invoice => {
        const matchesSearch = invoice.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
            invoice.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
            invoice.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = activeFilter === 'all' || invoice.status === activeFilter;
        return matchesSearch && matchesFilter;
    });

    const totalPaid = mockInvoices
        .filter(inv => inv.status === 'paid')
        .reduce((sum, inv) => sum + parseFloat(inv.amount.replace(/[$,]/g, '')), 0);

    const totalPending = mockInvoices
        .filter(inv => inv.status === 'pending')
        .reduce((sum, inv) => sum + parseFloat(inv.amount.replace(/[$,]/g, '')), 0);

    const totalOverdue = mockInvoices
        .filter(inv => inv.status === 'overdue')
        .reduce((sum, inv) => sum + parseFloat(inv.amount.replace(/[$,]/g, '')), 0);

    const stats = [
        {
            label: 'Total Paid',
            value: `$${(totalPaid / 1000).toFixed(1)}K`,
            icon: CheckCircle2,
            color: 'text-green-600',
            bgColor: 'bg-green-50'
        },
        {
            label: 'Pending Payment',
            value: `$${(totalPending / 1000).toFixed(1)}K`,
            icon: Clock,
            color: 'text-blue-600',
            bgColor: 'bg-blue-50'
        },
        {
            label: 'Overdue',
            value: `$${(totalOverdue / 1000).toFixed(1)}K`,
            icon: AlertTriangle,
            color: 'text-red-600',
            bgColor: 'bg-red-50'
        },
        {
            label: 'Total Invoices',
            value: mockInvoices.length,
            icon: FileText,
            color: 'text-slate-600',
            bgColor: 'bg-slate-50'
        }
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Invoices</h1>
                    <p className="text-slate-600 mt-1">Manage payments and track invoice status</p>
                </div>
                <Link href="/dashboard">
                    <Button size="lg" className="gap-2">
                        <Plus className="w-5 h-5" />
                        Create Invoice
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
                                        <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                                    </div>
                                    <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center ${stat.color}`}>
                                        <stat.icon className="w-6 h-6" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Recent Payments */}
            <Card>
                <CardContent className="p-6">
                    <h3 className="font-semibold text-slate-900 mb-4">Recent Payments</h3>
                    <div className="space-y-3">
                        {mockInvoices.filter(inv => inv.status === 'paid').slice(0, 3).map((invoice) => (
                            <div key={invoice.id} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-900">{invoice.client}</p>
                                        <p className="text-sm text-slate-600">{invoice.project}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold text-slate-900">{invoice.amount}</p>
                                    <p className="text-xs text-slate-500">Paid {invoice.paidDate}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Filters and Search */}
            <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                            <Input
                                placeholder="Search invoices by client, project, or ID..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <div className="flex gap-2">
                            {['all', 'paid', 'pending', 'overdue'].map((filter) => (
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

            {/* Invoices Table */}
            <Card>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-slate-50 border-b border-slate-200">
                                <tr>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Invoice ID</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Client</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Project</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Amount</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Due Date</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Status</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-slate-900">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredInvoices.map((invoice, index) => (
                                    <motion.tr
                                        key={invoice.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.2, delay: index * 0.03 }}
                                        className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                                    >
                                        <td className="py-4 px-6">
                                            <span className="font-mono text-sm font-medium text-slate-900">{invoice.id}</span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white text-xs font-semibold">
                                                    {invoice.client.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <span className="font-medium text-slate-900">{invoice.client}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-slate-700">{invoice.project}</td>
                                        <td className="py-4 px-6">
                                            <span className="font-semibold text-slate-900">{invoice.amount}</span>
                                        </td>
                                        <td className="py-4 px-6 text-sm text-slate-600">{invoice.dueDate}</td>
                                        <td className="py-4 px-6">
                                            <Badge className={statusConfig[invoice.status as keyof typeof statusConfig].color}>
                                                {statusConfig[invoice.status as keyof typeof statusConfig].label}
                                            </Badge>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex gap-2">
                                                <Button variant="outline" size="sm">
                                                    View
                                                </Button>
                                                <Button variant="ghost" size="sm">
                                                    <Download className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {filteredInvoices.length === 0 && (
                        <div className="text-center py-12">
                            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                            <p className="text-slate-600">No invoices found</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
