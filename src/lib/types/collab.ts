export interface Collab {
  _id: string;
  collabName: string;
  collabSlug: string;
  collabImage?: string;
  collabDesc?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
}
