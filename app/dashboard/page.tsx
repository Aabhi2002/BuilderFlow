'use client';

import { Suspense, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
    Users,
    DollarSign,
    FileText,
    Home,
    Plus
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LeadPipeline } from '@/components/dashboard/LeadPipeline';
import { AddLeadModal, NewLead } from '@/components/dashboard/AddLeadModal';
import { useSearchParams } from 'next/navigation';

interface Lead {
    id: string;
    clientName: string;
    projectType: string;
    budget: string;
    timeline: string;
    location: string;
    phone: string;
    email: string;
    notes: string;
    status: 'new' | 'contacted' | 'estimate-sent' | 'won';
}

const initialLeads: Lead[] = [
    {
        id: '1',
        clientName: 'Sarah Johnson',
        projectType: 'Kitchen Remodel',
        budget: '$35,000 - $45,000',
        timeline: '2-3 months',
        location: 'Seattle, WA',
        phone: '(206) 555-0123',
        email: 'sarah.j@email.com',
        notes: 'Looking to modernize kitchen with new cabinets, countertops, and appliances. Interested in quartz countertops.',
        status: 'new'
    },
    {
        id: '2',
        clientName: 'Michael Chen',
        projectType: 'Bathroom Renovation',
        budget: '$18,000 - $25,000',
        timeline: '4-6 weeks',
        location: 'Bellevue, WA',
        phone: '(425) 555-0456',
        email: 'mchen@email.com',
        notes: 'Master bathroom renovation. Walk-in shower, double vanity, heated floors.',
        status: 'new'
    },
    {
        id: '3',
        clientName: 'David Martinez',
        projectType: 'Deck Installation',
        budget: '$12,000 - $18,000',
        timeline: '3-4 weeks',
        location: 'Redmond, WA',
        phone: '(425) 555-0789',
        email: 'dmartinez@email.com',
        notes: '20x16 composite deck with built-in seating and pergola.',
        status: 'contacted'
    },
    {
        id: '4',
        clientName: 'Emily Rodriguez',
        projectType: 'Basement Finishing',
        budget: '$45,000 - $60,000',
        timeline: '3-4 months',
        location: 'Kirkland, WA',
        phone: '(206) 555-0321',
        email: 'emily.r@email.com',
        notes: 'Full basement finish with home theater, wet bar, and guest bedroom.',
        status: 'contacted'
    },
    {
        id: '5',
        clientName: 'James Wilson',
        projectType: 'Roofing Replacement',
        budget: '$15,000 - $22,000',
        timeline: '1-2 weeks',
        location: 'Tacoma, WA',
        phone: '(253) 555-0654',
        email: 'jwilson@email.com',
        notes: 'Asphalt shingle roof replacement. 2,400 sq ft.',
        status: 'estimate-sent'
    },
    {
        id: '6',
        clientName: 'Lisa Anderson',
        projectType: 'Home Addition',
        budget: '$85,000 - $120,000',
        timeline: '5-6 months',
        location: 'Sammamish, WA',
        phone: '(425) 555-0987',
        email: 'landerson@email.com',
        notes: 'Second story addition with 2 bedrooms and 1 bathroom.',
        status: 'estimate-sent'
    },
    {
        id: '7',
        clientName: 'Robert Taylor',
        projectType: 'Landscape Upgrade',
        budget: '$8,000 - $12,000',
        timeline: '2-3 weeks',
        location: 'Issaquah, WA',
        phone: '(425) 555-0147',
        email: 'rtaylor@email.com',
        notes: 'Front and backyard landscaping with irrigation system.',
        status: 'won'
    },
    {
        id: '8',
        clientName: 'Jennifer Lee',
        projectType: 'Kitchen Remodel',
        budget: '$28,000 - $38,000',
        timeline: '6-8 weeks',
        location: 'Renton, WA',
        phone: '(206) 555-0258',
        email: 'jlee@email.com',
        notes: 'Mid-range kitchen update with new cabinets and granite countertops.',
        status: 'won'
    }
];

function DashboardContent() {
    const searchParams = useSearchParams();
    const demoMode = searchParams.get('demo');
    const [leads, setLeads] = useState<Lead[]>(initialLeads);
    const [isAddLeadOpen, setIsAddLeadOpen] = useState(false);
    const [totalLeads, setTotalLeads] = useState(initialLeads.length);

    const handleAddLead = useCallback((newLeadData: NewLead) => {
        const newLead: Lead = {
            id: `${Date.now()}`,
            ...newLeadData
        };
        setLeads(prev => [newLead, ...prev]);
    }, []);

    const handleLeadsChange = useCallback((count: number) => {
        setTotalLeads(count);
    }, []);

    const stats = [
        {
            title: 'Total Leads',
            value: totalLeads.toString(),
            change: '+12%',
            changeType: 'positive' as const,
            icon: Users,
            color: 'bg-blue-50 text-blue-600'
        },
        {
            title: 'Active Projects',
            value: '8',
            change: '+3',
            changeType: 'positive' as const,
            icon: Home,
            color: 'bg-green-50 text-green-600'
        },
        {
            title: 'Pending Estimates',
            value: '6',
            change: '2 urgent',
            changeType: 'warning' as const,
            icon: FileText,
            color: 'bg-orange-50 text-orange-600'
        },
        {
            title: 'Revenue',
            value: '$48.2K',
            change: '+8%',
            changeType: 'positive' as const,
            icon: DollarSign,
            color: 'bg-emerald-50 text-emerald-600'
        }
    ];

    return (
        <div className="space-y-8">
            {/* Header with Add Lead Button */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">Dashboard Overview</h2>
                    <p className="text-slate-600 mt-1">Track your leads and business metrics</p>
                </div>
                <Button size="lg" onClick={() => setIsAddLeadOpen(true)} className="gap-2">
                    <Plus className="w-5 h-5" />
                    Add Lead
                </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                        <Card>
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                                        <stat.icon className="w-6 h-6" />
                                    </div>
                                    <div className={`text-sm font-medium ${stat.changeType === 'positive' ? 'text-green-600' :
                                        stat.changeType === 'warning' ? 'text-orange-600' :
                                            'text-slate-600'
                                        }`}>
                                        {stat.change}
                                    </div>
                                </div>
                                <div className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</div>
                                <div className="text-sm text-slate-600">{stat.title}</div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Lead Pipeline */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
            >
                <Card>
                    <CardHeader>
                        <CardTitle>Lead Pipeline</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <LeadPipeline
                            autoOpenDemo={demoMode === 'estimate'}
                            onLeadsChange={handleLeadsChange}
                            externalLeads={leads}
                        />
                    </CardContent>
                </Card>
            </motion.div>

            {/* Add Lead Modal */}
            <AddLeadModal
                isOpen={isAddLeadOpen}
                onClose={() => setIsAddLeadOpen(false)}
                onAddLead={handleAddLead}
            />
        </div>
    );
}

export default function DashboardPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-slate-600">Loading dashboard...</p>
                </div>
            </div>
        }>
            <DashboardContent />
        </Suspense>
    );
}
