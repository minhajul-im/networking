export interface CategoryType {
  categoryName: string;
}

export interface CategoryTypeResult {
  id: number;
  categoryName: string;
  _count?: { product?: number | null } | null;
  createdAt: Date;
  updatedAt: Date;
}
