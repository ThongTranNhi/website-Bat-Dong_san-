import { LeadPriority, LeadStatus } from '../enums';

export interface CreateLeadDto {
  fullName: string;
  phone: string;
  email?: string;
  propertyId?: string;
  listingId?: string;
  notes?: string;
  preferredTourTime?: string;
  source?: string;
  consent: boolean;
}

export interface LeadSummaryDto {
  id: string;
  contactName: string;
  contactPhone: string;
  propertyTitle?: string;
  status: LeadStatus;
  priority: LeadPriority;
  assignedSalesName?: string;
  createdAt: string;
}

export interface AssignLeadDto {
  leadId: string;
  salesId: string;
}

export interface CreateLeadActivityDto {
  leadId: string;
  actionType: string;
  description: string;
}
