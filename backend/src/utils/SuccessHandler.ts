import { Response } from "express";

class Common {
  public code: number;
  public status: boolean;

  constructor(code: number, status: boolean) {
    this.code = code;
    this.status = status;
  }
}

export class SuccessHandler extends Common {
  public data?: any;
  public message?: string;

  constructor(code: number = 200, message: string = "Success", data?: any) {
    super(code, true);
    this.data = data;
    this.message = message;
  }

  static handle(res: Response, code: number, message?: string, data?: any) {
    return res.status(code).json(new SuccessHandler(code, message, data));
  }
}
