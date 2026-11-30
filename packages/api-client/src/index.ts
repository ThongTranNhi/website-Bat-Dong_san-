import { CreateLeadRequestDto, PublicPropertySummary } from '@realestate/contracts';

export class RealEstateApiClient {
  constructor(private baseUrl: string) {}

  async submitLead(dto: CreateLeadRequestDto): Promise<{ success: boolean; leadId: string }> {
    const res = await fetch(`${this.baseUrl}/api/crm/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto)
    });
    return res.json();
  }
}
