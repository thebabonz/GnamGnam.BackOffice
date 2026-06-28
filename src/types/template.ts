import type { BasePaginatedRequestType } from 'src/api/common';

export type TemplateCmpType = {
  id: string;
  type: string;
};

export type TemplateType = TemplateCmpType & {
  file?: FileType;
};

export type FileType = {
  name: string;
  content: string;
};

export type TemplatePaginatedRequest = BasePaginatedRequestType;

export enum TemplateTypeEnum {
  RECIPE_BODY = 'recipe-body',
  RECIPE_INGREDIENTS_BODY = 'recipe-ingredients-body',
  RECIPE_INGREDIENTS_INGREDIENT_LINE = 'recipe-ingredients-i-line',
  RECIPE_INGREDIENTS_SECTION_LINE = 'recipe-ingredients-s-line',
  RECIPE_TOOLS_BODY = 'recipe-tools-body',
  RECIPE_TOOLS_LINE = 'recipe-tools-line',
  RECIPE_STEPS_BODY = 'recipe-steps-body',
  RECIPE_STEPS_LINE = 'recipe-steps-line',
}

export type TemplateTypeOptionType = { key: TemplateTypeEnum; value: string };
export const TEMPLATE_TYPE_OPTIONS_ARRAY: TemplateTypeOptionType[] = [
  {
    key: TemplateTypeEnum.RECIPE_BODY,
    value: 'Ricetta - Corpo',
  },
  {
    key: TemplateTypeEnum.RECIPE_INGREDIENTS_BODY,
    value: 'Ricetta - Ingredienti - Corpo',
  },
  {
    key: TemplateTypeEnum.RECIPE_INGREDIENTS_INGREDIENT_LINE,
    value: 'Ricetta - Ingredienti - Linea ingrediente',
  },
  {
    key: TemplateTypeEnum.RECIPE_INGREDIENTS_SECTION_LINE,
    value: 'Ricetta - Ingredienti - Linea sezione',
  },
  {
    key: TemplateTypeEnum.RECIPE_TOOLS_BODY,
    value: 'Ricetta - Strumenti - Corpo',
  },
  {
    key: TemplateTypeEnum.RECIPE_TOOLS_LINE,
    value: 'Ricetta - Strumenti - Linea',
  },
  {
    key: TemplateTypeEnum.RECIPE_STEPS_BODY,
    value: 'Ricetta - Passaggi - Corpo',
  },
  {
    key: TemplateTypeEnum.RECIPE_STEPS_LINE,
    value: 'Ricetta - Passaggi - Linea',
  },
];
