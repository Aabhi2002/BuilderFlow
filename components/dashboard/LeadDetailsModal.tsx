'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    DollarSign,
    Calendar,
    MapPin,
    Phone,
    Mail,
    FileText,
    Sparkles,
    Loader2,
    CheckCircle2,
    Send,
    RefreshCw,
    Save,
    User,
    Building2
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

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
    status: string;
}

interface EstimateData {
    projectSummary: string;
    laborCost: string;
    materialCost: string;
    totalEstimate: string;
    timeline: string;
    recommendations: string;
}

interface LeadDetailsModalProps {
    lead: Lead;
    isOpen: boolean;
    onClose: () => void;
}

export function LeadDetailsModal({ lead, isOpen, onClose }: LeadDetailsModalProps) {
    const [showEstimateForm, setShowEstimateForm] = useState(false);
    const [estimatePrompt, setEstimatePrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [estimate, setEstimate] = useState<EstimateData | null>(null);
    const [showProposal, setShowProposal] = useState(false);
    const [proposalSent, setProposalSent] = useState(false);
    const [isSaved, setIsSaved] = useState(false);

    // Editable estimate state
    const [editableEstimate, setEditableEstimate] = useState<EstimateData | null>(null);

    const handleGenerateEstimate = async () => {
        if (!estimatePrompt.trim()) return;

        setIsGenerating(true);

        try {
            const response = await fetch('/api/generate-estimate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    prompt: estimatePrompt,
                    clientName: lead.clientName,
                    projectType: lead.projectType,
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to generate estimate');
            }

            const data = await response.json();
            setEstimate(data.estimate);
            setEditableEstimate(data.estimate);
            setShowEstimateForm(false);
        } catch (error) {
            console.error('Error generating estimate:', error);
            alert('Failed to generate estimate. Please check your OpenAI API key in .env.local');
        } finally {
            setIsGenerating(false);
        }
    };

    const handleSaveEstimate = () => {
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2000);
    };

    const handleRegenerateEstimate = () => {
        setEstimate(null);
        setEditableEstimate(null);
        setShowEstimateForm(true);
    };

    const handleSendProposal = () => {
        setProposalSent(true);
        setTimeout(() => {
            setProposalSent(false);
            setShowProposal(false);
        }, 2000);
    };

    const updateEstimateField = (field: keyof EstimateData, value: string) => {
        if (editableEstimate) {
            setEditableEstimate({
                ...editableEstimate,
                [field]: value
            });
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-[95vw] lg:max-w-7xl h-[95vh] p-0 gap-0 overflow-hidden">
                {/* Sticky Header */}
                <DialogHeader className="px-8 py-5 border-b border-slate-200 bg-white shrink-0">
                    <DialogTitle className="text-2xl font-bold">Lead Details & Estimate</DialogTitle>
                </DialogHeader>

                {/* Split Layout Container */}
                <div className="flex flex-col lg:flex-row h-full overflow-hidden">
                    {/* LEFT SIDEBAR - Lead Information */}
                    <div className="lg:w-[35%] border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50 overflow-y-auto">
                        <div className="p-6 space-y-6">
                            {/* Client Header */}
                            <div>
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white font-bold text-lg">
                                        {lead.clientName.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-slate-900">{lead.clientName}</h3>
                                        <Badge className="bg-blue-100 text-blue-700 mt-1">
                                            {lead.status === 'new' ? 'New Lead' :
                                                lead.status === 'contacted' ? 'Contacted' :
                                                    lead.status === 'estimate-sent' ? 'Estimate Sent' : 'Won'}
                                        </Badge>
                                    </div>
                                </div>
                            </div>

                            {/* Project Type */}
                            <Card>
                                <CardContent className="p-4">
                                    <div className="flex items-center gap-3 text-slate-700">
                                        <Building2 className="w-5 h-5 text-blue-600" />
                                        <div className="flex-1">
                                            <div className="text-xs text-slate-500 mb-0.5">Project Type</div>
                                            <div className="font-semibold text-slate-900">{lead.projectType}</div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Budget & Timeline */}
                            <div className="grid grid-cols-2 gap-3">
                                <Card>
                                    <CardContent className="p-4">
                                        <DollarSign className="w-5 h-5 text-green-600 mb-2" />
                                        <div className="text-xs text-slate-500 mb-1">Budget</div>
                                        <div className="font-semibold text-slate-900 text-sm">{lead.budget}</div>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardContent className="p-4">
                                        <Calendar className="w-5 h-5 text-purple-600 mb-2" />
                                        <div className="text-xs text-slate-500 mb-1">Timeline</div>
                                        <div className="font-semibold text-slate-900 text-sm">{lead.timeline}</div>
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Contact Information */}
                            <Card>
                                <CardContent className="p-4 space-y-3">
                                    <h4 className="font-semibold text-slate-900 text-sm mb-3">Contact Information</h4>

                                    <div className="flex items-center gap-3 text-slate-700">
                                        <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                                        <div className="text-sm">{lead.location}</div>
                                    </div>

                                    <div className="flex items-center gap-3 text-slate-700">
                                        <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                                        <div className="text-sm">{lead.phone}</div>
                                    </div>

                                    <div className="flex items-center gap-3 text-slate-700">
                                        <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                                        <div className="text-sm break-all">{lead.email}</div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Project Notes */}
                            <Card>
                                <CardContent className="p-4">
                                    <div className="flex items-start gap-3">
                                        <FileText className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                                        <div className="flex-1">
                                            <div className="text-xs text-slate-500 mb-2">Project Notes</div>
                                            <div className="text-sm text-slate-700 leading-relaxed">{lead.notes}</div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* RIGHT SIDE - Estimate Workspace */}
                    <div className="flex-1 overflow-y-auto bg-white">
                        <div className="p-8">
                            {/* Initial State - No Estimate */}
                            {!showEstimateForm && !estimate && !showProposal && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className="flex flex-col items-center justify-center py-20"
                                >
                                    <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mb-6">
                                        <Sparkles className="w-10 h-10 text-blue-600" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900 mb-3">Generate AI Estimate</h3>
                                    <p className="text-slate-600 text-center max-w-md mb-8">
                                        Use AI to create a detailed project estimate in seconds. Describe the project and get labor costs, materials, and timeline.
                                    </p>
                                    <Button
                                        size="lg"
                                        className="px-8"
                                        onClick={() => setShowEstimateForm(true)}
                                    >
                                        <Sparkles className="w-5 h-5 mr-2" />
                                        Start Estimate
                                    </Button>
                                </motion.div>
                            )}

                            {/* Estimate Form */}
                            <AnimatePresence>
                                {showEstimateForm && !estimate && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        transition={{ duration: 0.3 }}
                                        className="space-y-6"
                                    >
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                                                <Sparkles className="w-6 h-6 text-blue-600" />
                                            </div>
                                            <div>
                                                <h3 className="text-2xl font-bold text-slate-900">AI Estimate Generator</h3>
                                                <p className="text-sm text-slate-600">Describe the project in detail for accurate estimates</p>
                                            </div>
                                        </div>

                                        <Card className="border-blue-200 bg-blue-50/30">
                                            <CardContent className="p-6">
                                                <label className="block text-sm font-semibold text-slate-900 mb-3">
                                                    Project Description
                                                </label>
                                                <Textarea
                                                    placeholder="Example: Complete kitchen remodel with new cabinets, quartz countertops, stainless steel appliances, tile backsplash, and updated lighting. Approximately 200 sq ft. Client wants modern farmhouse style."
                                                    value={estimatePrompt}
                                                    onChange={(e) => setEstimatePrompt(e.target.value)}
                                                    className="min-h-[200px] bg-white text-base leading-relaxed resize-none"
                                                    disabled={isGenerating}
                                                />
                                                <p className="text-xs text-slate-500 mt-3">
                                                    💡 Tip: Include project scope, square footage, materials, and any special requirements for best results.
                                                </p>
                                            </CardContent>
                                        </Card>

                                        <div className="flex gap-3">
                                            <Button
                                                onClick={handleGenerateEstimate}
                                                disabled={isGenerating || !estimatePrompt.trim()}
                                                size="lg"
                                                className="flex-1"
                                            >
                                                {isGenerating ? (
                                                    <>
                                                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                                        Generating Estimate...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Sparkles className="w-5 h-5 mr-2" />
                                                        Generate Estimate
                                                    </>
                                                )}
                                            </Button>
                                            <Button
                                                variant="outline"
                                                onClick={() => setShowEstimateForm(false)}
                                                disabled={isGenerating}
                                                size="lg"
                                            >
                                                Cancel
                                            </Button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Loading State */}
                            <AnimatePresence>
                                {isGenerating && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="flex flex-col items-center justify-center py-20"
                                    >
                                        <div className="relative mb-6">
                                            <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                                            <Sparkles className="w-8 h-8 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                                        </div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">Analyzing Project Requirements</h3>
                                        <p className="text-slate-600">AI is calculating costs, timeline, and recommendations...</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Editable Estimate Results */}
                            <AnimatePresence>
                                {editableEstimate && !showProposal && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5 }}
                                        className="space-y-8"
                                    >
                                        {/* Header */}
                                        <div className="flex items-start justify-between pb-6 border-b border-slate-200">
                                            <div className="flex items-center gap-4">
                                                <div className="w-14 h-14 rounded-lg bg-green-100 flex items-center justify-center">
                                                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                                                </div>
                                                <div>
                                                    <h3 className="text-2xl font-bold text-slate-900">Estimate Generated</h3>
                                                    <p className="text-sm text-slate-600 mt-1">Review and edit the AI-generated estimate below</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Project Summary */}
                                        <div className="space-y-3">
                                            <label className="block text-base font-semibold text-slate-900">
                                                Project Summary
                                            </label>
                                            <Textarea
                                                value={editableEstimate.projectSummary}
                                                onChange={(e) => updateEstimateField('projectSummary', e.target.value)}
                                                className="min-h-[120px] text-base leading-relaxed resize-none border-slate-300 focus:border-blue-500"
                                            />
                                        </div>

                                        {/* Cost Breakdown Grid */}
                                        <div className="space-y-3">
                                            <label className="block text-base font-semibold text-slate-900">
                                                Cost Breakdown
                                            </label>
                                            <div className="grid md:grid-cols-2 gap-5">
                                                <Card className="border-slate-300 hover:border-slate-400 transition-colors">
                                                    <CardContent className="p-6">
                                                        <label className="block text-sm font-medium text-slate-600 mb-3">
                                                            Labor Cost
                                                        </label>
                                                        <Input
                                                            value={editableEstimate.laborCost}
                                                            onChange={(e) => updateEstimateField('laborCost', e.target.value)}
                                                            className="text-3xl font-bold text-slate-900 border-slate-300 h-16 px-4"
                                                            placeholder="$0 - $0"
                                                        />
                                                    </CardContent>
                                                </Card>

                                                <Card className="border-slate-300 hover:border-slate-400 transition-colors">
                                                    <CardContent className="p-6">
                                                        <label className="block text-sm font-medium text-slate-600 mb-3">
                                                            Material Cost
                                                        </label>
                                                        <Input
                                                            value={editableEstimate.materialCost}
                                                            onChange={(e) => updateEstimateField('materialCost', e.target.value)}
                                                            className="text-3xl font-bold text-slate-900 border-slate-300 h-16 px-4"
                                                            placeholder="$0 - $0"
                                                        />
                                                    </CardContent>
                                                </Card>

                                                <Card className="border-slate-300 hover:border-slate-400 transition-colors">
                                                    <CardContent className="p-6">
                                                        <label className="block text-sm font-medium text-slate-600 mb-3">
                                                            Timeline
                                                        </label>
                                                        <Input
                                                            value={editableEstimate.timeline}
                                                            onChange={(e) => updateEstimateField('timeline', e.target.value)}
                                                            className="text-3xl font-bold text-slate-900 border-slate-300 h-16 px-4"
                                                            placeholder="0-0 weeks"
                                                        />
                                                    </CardContent>
                                                </Card>

                                                <Card className="border-blue-400 bg-gradient-to-br from-blue-50 to-blue-100/50 hover:border-blue-500 transition-colors">
                                                    <CardContent className="p-6">
                                                        <label className="block text-sm font-medium text-blue-900 mb-3">
                                                            Total Estimate
                                                        </label>
                                                        <Input
                                                            value={editableEstimate.totalEstimate}
                                                            onChange={(e) => updateEstimateField('totalEstimate', e.target.value)}
                                                            className="text-3xl font-bold text-blue-700 border-blue-300 bg-white h-16 px-4"
                                                            placeholder="$0 - $0"
                                                        />
                                                    </CardContent>
                                                </Card>
                                            </div>
                                        </div>

                                        {/* Additional Notes */}
                                        <div className="space-y-3">
                                            <label className="block text-base font-semibold text-slate-900">
                                                Additional Notes & Recommendations
                                            </label>
                                            <Textarea
                                                value={editableEstimate.recommendations}
                                                onChange={(e) => updateEstimateField('recommendations', e.target.value)}
                                                className="min-h-[140px] text-base leading-relaxed resize-none border-slate-300 focus:border-blue-500"
                                            />
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex gap-3 pt-6 border-t border-slate-200">
                                            <Button
                                                size="lg"
                                                onClick={handleSaveEstimate}
                                                variant="outline"
                                                className="gap-2 px-6"
                                            >
                                                {isSaved ? (
                                                    <>
                                                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                                                        Saved!
                                                    </>
                                                ) : (
                                                    <>
                                                        <Save className="w-5 h-5" />
                                                        Save Draft
                                                    </>
                                                )}
                                            </Button>
                                            <Button
                                                size="lg"
                                                onClick={handleRegenerateEstimate}
                                                variant="outline"
                                                className="gap-2 px-6"
                                            >
                                                <RefreshCw className="w-5 h-5" />
                                                Regenerate
                                            </Button>
                                            <Button
                                                size="lg"
                                                className="flex-1 gap-2"
                                                onClick={() => setShowProposal(true)}
                                            >
                                                <FileText className="w-5 h-5" />
                                                Generate Proposal
                                            </Button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Proposal Preview */}
                            <AnimatePresence>
                                {showProposal && editableEstimate && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5 }}
                                        className="space-y-6"
                                    >
                                        <Card className="border-2 border-slate-200 shadow-lg">
                                            <CardContent className="p-10">
                                                <div className="text-center mb-10">
                                                    <div className="flex items-center justify-center gap-3 mb-4">
                                                        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                                                            <Sparkles className="w-7 h-7 text-white" />
                                                        </div>
                                                        <span className="text-3xl font-bold text-slate-900">BuilderFlow</span>
                                                    </div>
                                                    <h2 className="text-4xl font-bold text-slate-900 mb-3">Project Proposal</h2>
                                                    <p className="text-lg text-slate-600">Prepared for {lead.clientName}</p>
                                                </div>

                                                <div className="border-t border-b border-slate-200 py-8 mb-8">
                                                    <div className="grid md:grid-cols-2 gap-8">
                                                        <div>
                                                            <h3 className="font-semibold text-slate-900 mb-3 text-lg">Client Information</h3>
                                                            <div className="space-y-2 text-slate-700">
                                                                <p className="font-medium">{lead.clientName}</p>
                                                                <p>{lead.email}</p>
                                                                <p>{lead.phone}</p>
                                                                <p>{lead.location}</p>
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <h3 className="font-semibold text-slate-900 mb-3 text-lg">Project Details</h3>
                                                            <div className="space-y-2 text-slate-700">
                                                                <p><strong>Type:</strong> {lead.projectType}</p>
                                                                <p><strong>Timeline:</strong> {editableEstimate.timeline}</p>
                                                                <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="mb-8">
                                                    <h3 className="font-semibold text-slate-900 mb-4 text-lg">Project Overview</h3>
                                                    <p className="text-slate-700 leading-relaxed text-base">{editableEstimate.projectSummary}</p>
                                                </div>

                                                <div className="mb-8">
                                                    <h3 className="font-semibold text-slate-900 mb-4 text-lg">Cost Breakdown</h3>
                                                    <div className="space-y-3">
                                                        <div className="flex justify-between py-3 border-b border-slate-200">
                                                            <span className="text-slate-700 text-base">Labor</span>
                                                            <span className="font-semibold text-slate-900 text-base">{editableEstimate.laborCost}</span>
                                                        </div>
                                                        <div className="flex justify-between py-3 border-b border-slate-200">
                                                            <span className="text-slate-700 text-base">Materials</span>
                                                            <span className="font-semibold text-slate-900 text-base">{editableEstimate.materialCost}</span>
                                                        </div>
                                                        <div className="flex justify-between py-4 bg-blue-50 px-6 rounded-lg mt-4">
                                                            <span className="font-semibold text-slate-900 text-lg">Total Investment</span>
                                                            <span className="text-2xl font-bold text-blue-700">{editableEstimate.totalEstimate}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="mb-10">
                                                    <h3 className="font-semibold text-slate-900 mb-4 text-lg">Additional Notes</h3>
                                                    <p className="text-slate-700 leading-relaxed whitespace-pre-line text-base">{editableEstimate.recommendations}</p>
                                                </div>

                                                <div className="border-t border-slate-200 pt-8">
                                                    <div className="bg-slate-50 p-5 rounded-lg mb-6">
                                                        <p className="text-slate-600 text-center">
                                                            By signing below, you agree to the terms and pricing outlined in this proposal.
                                                        </p>
                                                    </div>
                                                    <div className="grid md:grid-cols-2 gap-8">
                                                        <div>
                                                            <div className="border-b-2 border-slate-300 pb-2 mb-2 h-12"></div>
                                                            <p className="text-sm text-slate-600">Client Signature</p>
                                                        </div>
                                                        <div>
                                                            <div className="border-b-2 border-slate-300 pb-2 mb-2 h-12"></div>
                                                            <p className="text-sm text-slate-600">Date</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>

                                        {!proposalSent ? (
                                            <div className="flex gap-4">
                                                <Button
                                                    size="lg"
                                                    className="flex-1 h-14 text-base"
                                                    onClick={handleSendProposal}
                                                >
                                                    <Send className="w-5 h-5 mr-2" />
                                                    Send Proposal to Client
                                                </Button>
                                                <Button
                                                    size="lg"
                                                    variant="outline"
                                                    onClick={() => setShowProposal(false)}
                                                    className="h-14 px-8"
                                                >
                                                    Back to Estimate
                                                </Button>
                                            </div>
                                        ) : (
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                className="bg-green-50 border-2 border-green-200 rounded-lg p-8 text-center"
                                            >
                                                <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
                                                <h3 className="text-2xl font-bold text-green-900 mb-2">Proposal Sent!</h3>
                                                <p className="text-green-700 text-lg">The proposal has been sent to {lead.email}</p>
                                            </motion.div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
