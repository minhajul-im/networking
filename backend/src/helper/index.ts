import { Request } from "express";
import { UserType } from "../types/user.type";

export const getIdFromParams = (req: Request): number => {
  const { id } = req.params;

  return Number(id);
};
export const getQueryFromParams = (req: Request): string => {
  const { query } = req.params;

  return query;
};

export const isEmptyObject = (obj = {}) => {
  return Object.keys(obj)?.length > 0 ? true : false;
};

export const formateUserData = (user: UserType) => {
  return {
    id: user.id,
    name: user.name,
    contact: user.contact,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

export const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const toUnderscoreKey = (input: string): string => {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^\w\u0980-\u09FF]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .replace(/_+/g, "_");
};
