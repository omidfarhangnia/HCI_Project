export type AdImage = {
  id: string;
  file: File;
};

export type AdCondition = "" | "new" | "like-new" | "used" | "needs-repair";

export type AdFormData = {
  title: string;
  description: string;
  images: AdImage[];
  mainImageId: string | null;
  category: string;
  city: string;
  condition: AdCondition;
  price: string;
};
