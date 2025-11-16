import { Request, Response } from "express";

export const healthController = async (req: Request, res: Response): Promise<Response> => {
  return res.status(200).json({ status: "OK" });
};
