import { offer } from './offer.ts';
import { operatingLoop as op } from './operations.ts';
import { economics } from './economics.ts';

function usd(value: number): string {
  return value.toLocaleString('en-US', { maximumFractionDigits: 0 });
}

export function buildPlaybook(): string {
  const buyers = Math.floor(op.totalContacts * economics.expectedCloseRate);
  const missed = op.totalContacts - buyers;
  const gross = buyers * offer.priceUsd;
  const closeRate = (economics.expectedCloseRate * 100).toFixed(1);

  return [
    `Offer: a $${offer.priceUsd}, ${op.deliveryHours}-hour ${offer.name} for ${offer.buyers}: turn 60 recent unsold quotes into ${offer.deliverables[0]}. One $4,000 job repays it.`,
    `Day 1, 9am: agent scans Google reviews for "estimate"/"quote", shortlists ${op.firstDayProspects} firms and drafts your script plus a sample sequence for a $6,800 furnace job. Call ${op.firstDayShortlist} owners; offer 5 free quote follow-ups.`,
    `Days 2-6, full-time: contact ${op.dailyProspects}/day, 2 follow-ups. When sold, owners export/redact quotes; the agent personalizes by job, price and age; you check each. Owners send from their own number/email. Offer one free redo if a batch gets no replies. Take $${offer.depositUsd} deposit, $${offer.priceUsd - offer.depositUsd} before handover by cash/Zelle.`,
    `Math: assume ${missed} of ${op.totalContacts} contacts say no; ${buyers} buyers is a ${closeRate}% close. ${buyers}x$${offer.priceUsd}=$${usd(gross)} banked in week one. Payment/platform fees: $${economics.cardRate * 100 + economics.cardFixedUsd}; startup $${economics.agentCostUsd} on free sheets/email and your agent. Close by day ${op.closeByDay}; ${op.reserveDays} absorb slow payers or redos.`,
  ].join('\n');
}
