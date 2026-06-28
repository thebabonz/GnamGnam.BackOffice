import type { FileRefType } from './common';
import type { AppUserCmpType } from './appUsers';

export type RecipeCmpType = {
  id?: string;
  title?: string;
  description: string;
  category?: RecipeCategoryEnum;
  cookingTime: number;

  servings: number;
  // cuisine: string;
  image?: FileRefType;
  author?: AppUserCmpType;
  likes: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
  createdAt: string;
};

export enum RecipeCategoryEnum {
  APPETIZERS = 'appetizers',
  PASTA = 'pasta',
  MAINS = 'mains',
  ONE_POT = 'one-pot',
  SIDES = 'sides',
  SAUCES = 'sauces',
  BREADS_PIZZA = 'breads-pizza',
  DESSERTS = 'desserts',
  DRINKS = 'drinks',
}
