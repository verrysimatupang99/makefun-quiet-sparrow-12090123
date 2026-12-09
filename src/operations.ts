export type OperatingLoop = {
  firstDayProspects: number;
  firstDayShortlist: number;
  dailyProspects: number;
  totalContacts: number;
  deliveryHours: number;
  closeByDay: number;
  reserveDays: string;
};

export const operatingLoop: OperatingLoop = {
  firstDayProspects: 30,
  firstDayShortlist: 12,
  dailyProspects: 30,
  totalContacts: 162,
  deliveryHours: 48,
  closeByDay: 5,
  reserveDays: 'days 6-7',
};
