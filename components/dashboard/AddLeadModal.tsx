'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Loader2, CheckCircle2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';

interface AddLeadModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddLead: (lead: NewLead) => void;
}

export interface NewLead {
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

export function AddLeadModal({ isOpen, onClose, onAddLead }: AddLeadModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [formData, setFormData] = useState<NewLead>({
        clientName: '',
        projectType: '',
        budget: '',
        timeline: '',
        location: '',
        phone: '',
        email: '',
        notes: '',
        status: 'new'
    });

    const [errors, setErrors] = useState<Partial<Record<keyof NewLead, string>>>({});

    const validateForm = () => {
        const newErrors: Partial<Record<keyof NewLead, string>> = {};

        if (!formData.clientName.trim()) {
            newErrors.clientName = 'Client name is required';
        }
        if (!formData.projectType.trim()) {
            newErrors.projectType = 'Project type is required';
        }
        if (!formData.budget.trim()) {
            newErrors.budget = 'Budget is required';
        }
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));

        onAddLead(formData);
        setIsSubmitting(false);
        setShowSuccess(true);

        // Reset form and close after success animation
        setTimeout(() => {
            setShowSuccess(false);
            setFormData({
                clientName: '',
                projectType: '',
                budget: '',
                timeline: '',
                location: '',
                phone: '',
                email: '',
                notes: '',
                status: 'new'
            });
            setErrors({});
            onClose();
        }, 1500);
    };

    const handleChange = (field: keyof NewLead, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: undefined }));
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">Add New Lead</DialogTitle>
                </DialogHeader>

                <AnimatePresence mode="wait">
                    {showSuccess ? (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="py-12 text-center"
                        >
                            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                                <CheckCircle2 className="w-10 h-10 text-green-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-2">Lead Added!</h3>
                            <p className="text-slate-600">The new lead has been added to your pipeline</p>
                        </motion.div>
                    ) : (
                        <motion.form
                            key="form"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >
                            {/* Client Information */}
                            <Card className="border-slate-200">
                                <CardContent className="p-6 space-y-4">
                                    <h3 className="font-semibold text-slate-900 mb-4">Client Information</h3>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Client Name *
                                        </label>
                                        <Input
                                            value={formData.clientName}
                                            onChange={(e) => handleChange('clientName', e.target.value)}
                                            placeholder="John Smith"
                                            className={errors.clientName ? 'border-red-500' : ''}
                                        />
                                        {errors.clientName && (
                                            <p className="text-sm text-red-600 mt-1">{errors.clientName}</p>
                                        )}
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                                Email *
                                            </label>
                                            <Input
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => handleChange('email', e.target.value)}
                                                placeholder="john@example.com"
                                                className={errors.email ? 'border-red-500' : ''}
                                            />
                                            {errors.email && (
                                                <p className="text-sm text-red-600 mt-1">{errors.email}</p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                                Phone
                                            </label>
                                            <Input
                                                type="tel"
                                                value={formData.phone}
                                                onChange={(e) => handleChange('phone', e.target.value)}
                                                placeholder="(555) 123-4567"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Location
                                        </label>
                                        <Input
                                            value={formData.location}
                                            onChange={(e) => handleChange('location', e.target.value)}
                                            placeholder="Seattle, WA"
                                        />
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Project Details */}
                            <Card className="border-slate-200">
                                <CardContent className="p-6 space-y-4">
                                    <h3 className="font-semibold text-slate-900 mb-4">Project Details</h3>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Project Type *
                                        </label>
                                        <Input
                                            value={formData.projectType}
                                            onChange={(e) => handleChange('projectType', e.target.value)}
                                            placeholder="Kitchen Remodel, Bathroom Renovation, etc."
                                            className={errors.projectType ? 'border-red-500' : ''}
                                        />
                                        {errors.projectType && (
                                            <p className="text-sm text-red-600 mt-1">{errors.projectType}</p>
                                        )}
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                                Budget Range *
                                            </label>
                                            <Input
                                                value={formData.budget}
                                                onChange={(e) => handleChange('budget', e.target.value)}
                                                placeholder="$20,000 - $30,000"
                                                className={errors.budget ? 'border-red-500' : ''}
                                            />
                                            {errors.budget && (
                                                <p className="text-sm text-red-600 mt-1">{errors.budget}</p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                                Timeline
                                            </label>
                                            <Input
                                                value={formData.timeline}
                                                onChange={(e) => handleChange('timeline', e.target.value)}
                                                placeholder="2-3 months"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Pipeline Stage
                                        </label>
                                        <select
                                            value={formData.status}
                                            onChange={(e) => handleChange('status', e.target.value as NewLead['status'])}
                                            className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-colors"
                                        >
                                            <option value="new">New Lead</option>
                                            <option value="contacted">Contacted</option>
                                            <option value="estimate-sent">Estimate Sent</option>
                                            <option value="won">Won</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Project Notes
                                        </label>
                                        <Textarea
                                            value={formData.notes}
                                            onChange={(e) => handleChange('notes', e.target.value)}
                                            placeholder="Additional details about the project..."
                                            className="min-h-[100px] resize-none"
                                        />
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Actions */}
                            <div className="flex gap-3 pt-4">
                                <Button
                                    type="submit"
                                    size="lg"
                                    className="flex-1"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                            Adding Lead...
                                        </>
                                    ) : (
                                        <>
                                            <Plus className="w-5 h-5 mr-2" />
                                            Add Lead
                                        </>
                                    )}
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="lg"
                                    onClick={onClose}
                                    disabled={isSubmitting}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </motion.form>
                    )}
                </AnimatePresence>
            </DialogContent>
        </Dialog>
    );
}
