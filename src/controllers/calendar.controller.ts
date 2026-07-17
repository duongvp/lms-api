import { Request, Response } from "express";
import { getAllCalendars } from "../services/calendar.service";

export const getCalendars = async (
  req: Request,
  res: Response
) => {
  try {
    const calendars = await getAllCalendars();

    const data = JSON.parse(
      JSON.stringify(calendars, (_, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    );

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};