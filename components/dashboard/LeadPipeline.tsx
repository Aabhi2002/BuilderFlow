'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Calendar, MapPin, Phone, Mail } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LeadDetailsModal } from './LeadDetailsModal';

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

const mockLeads: Lead[] = [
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

const columns = [
    { id: 'new', title: 'New Leads', status: 'new' as const },
    { id: 'contacted', title: 'Contacted', status: 'contacted' as const },
    { id: 'estimate-sent', title: 'Estimate Sent', status: 'estimate-sent' as const },
    { id: 'won', title: 'Won', status: 'won' as const }
];

interface LeadPipelineProps {
    autoOpenDemo?: boolean;
    onLeadsChange?: (count: number) => void;
    externalLeads?: Lead[];
}

export function LeadPipeline({ autoOpenDemo, onLeadsChange, externalLeads }: LeadPipelineProps) {
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [leads, setLeads] = useState<Lead[]>(mockLeads);

    // Update leads when external leads change
    useEffect(() => {
        if (externalLeads) {
            setLeads(externalLeads);
        }
    }, [externalLeads]);

    // Notify parent of lead count changes
    useEffect(() => {
        if (onLeadsChange) {
            onLeadsChange(leads.length);
        }
    }, [leads.length, onLeadsChange]);

    useEffect(() => {
        if (autoOpenDemo) {
            // Auto-open the first lead for demo
            const firstLead = leads.find(lead => lead.status === 'new');
            if (firstLead) {
                setSelectedLead(firstLead);
                setIsModalOpen(true);
            }
        }
    }, [autoOpenDemo, leads]);

    const handleLeadClick = (lead: Lead) => {
        setSelectedLead(lead);
        setIsModalOpen(true);
    };

    const getLeadsByStatus = (status: string) => {
        return leads.filter(lead => lead.status === status);
    };

    const getBadgeColor = (status: string) => {
        switch (status) {
            case 'new':
                return 'bg-blue-100 text-blue-700 hover:bg-blue-100';
            case 'contacted':
                return 'bg-purple-100 text-purple-700 hover:bg-purple-100';
            case 'estimate-sent':
                return 'bg-orange-100 text-orange-700 hover:bg-orange-100';
            case 'won':
                return 'bg-green-100 text-green-700 hover:bg-green-100';
            default:
                return 'bg-slate-100 text-slate-700 hover:bg-slate-100';
        }
    };

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {columns.map((column, columnIndex) => {
                    const leads = getLeadsByStatus(column.status);
                    return (
                        <motion.div
                            key={column.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: columnIndex * 0.1 }}
                            className="flex flex-col"
                        >
                            <div className="mb-4">
                                <h3 className="font-semibold text-slate-900 mb-1">{column.title}</h3>
                                <p className="text-sm text-slate-500">{leads.length} leads</p>
                            </div>
                            <div className="space-y-3 flex-1">
                                {leads.map((lead, leadIndex) => (
                                    <motion.div
                                        key={lead.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3, delay: (columnIndex * 0.1) + (leadIndex * 0.05) }}
                                    >
                                        <Card
                                            className="cursor-pointer hover:shadow-md transition-shadow duration-200"
                                            onClick={() => handleLeadClick(lead)}
                                        >
                                            <CardContent className="p-4">
                                                <div className="flex items-start justify-between mb-3">
                                                    <h4 className="font-semibold text-slate-900 text-sm">{lead.clientName}</h4>
                                                    <Badge className={getBadgeColor(lead.status)} variant="secondary">
                                                        {lead.status === 'estimate-sent' ? 'Pending' :
                                                            lead.status === 'new' ? 'New' :
                                                                lead.status === 'contacted' ? 'Active' : 'Closed'}
                                                    </Badge>
                                                </div>
                                                <p className="text-sm font-medium text-slate-700 mb-3">{lead.projectType}</p>
                                                <div className="space-y-2">
                                                    <div className="flex items-center gap-2 text-xs text-slate-600">
                                                        <DollarSign className="w-3.5 h-3.5" />
                                                        <span>{lead.budget}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-xs text-slate-600">
                                                        <Calendar className="w-3.5 h-3.5" />
                                                        <span>{lead.timeline}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-xs text-slate-600">
                                                        <MapPin className="w-3.5 h-3.5" />
                                                        <span>{lead.location}</span>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {selectedLead && (
                <LeadDetailsModal
                    lead={selectedLead}
                    isOpen={isModalOpen}
                    onClose={() => {
                        setIsModalOpen(false);
                        setSelectedLead(null);
                    }}
                />
            )}
        </>
    );
}
