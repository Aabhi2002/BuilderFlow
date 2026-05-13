'use client';

import { useState, useCallback } from 'react';
import { LeadPipeline } from '@/components/dashboard/LeadPipeline';
import { AddLeadModal, NewLead } from '@/components/dashboard/AddLeadModal';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Users, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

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
        notes: 'Looking to modernize kitchen with new cabinets, countertops, and appliances.',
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

export default function LeadsPage() {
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
        { label: 'Total Leads', value: totalLeads.toString(), icon: Users, color: 'text-blue-600', bgColor: 'bg-blue-50' },
        { label: 'New This Week', value: leads.filter(l => l.status === 'new').length.toString(), icon: TrendingUp, color: 'text-green-600', bgColor: 'bg-green-50' },
        { label: 'In Progress', value: leads.filter(l => l.status === 'contacted').length.toString(), icon: Clock, color: 'text-orange-600', bgColor: 'bg-orange-50' },
        { label: 'Converted', value: leads.filter(l => l.status === 'won').length.toString(), icon: CheckCircle2, color: 'text-emerald-600', bgColor: 'bg-emerald-50' }
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Leads</h1>
                    <p className="text-slate-600 mt-1">Manage and track all incoming leads</p>
                </div>
                <Button size="lg" className="gap-2" onClick={() => setIsAddLeadOpen(true)}>
                    <Plus className="w-5 h-5" />
                    Add Lead
                </Button>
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

            {/* Lead Pipeline */}
            <Card>
                <CardHeader>
                    <CardTitle>Lead Pipeline</CardTitle>
                </CardHeader>
                <CardContent>
                    <LeadPipeline
                        onLeadsChange={handleLeadsChange}
                        externalLeads={leads}
                    />
                </CardContent>
            </Card>

            {/* Add Lead Modal */}
            <AddLeadModal
                isOpen={isAddLeadOpen}
                onClose={() => setIsAddLeadOpen(false)}
                onAddLead={handleAddLead}
            />
        </div>
    );
}
