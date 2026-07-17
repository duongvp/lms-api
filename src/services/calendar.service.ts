import prisma from "../lib/prisma";

export const getAllCalendars = async () => {
  const calendars = await prisma.$queryRaw`
    SELECT *
    FROM calendar
    LIMIT 10;
  `;

  return calendars;
};