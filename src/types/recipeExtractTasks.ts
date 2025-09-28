import { RecipeCmpType } from "./recipes";
import { AppUserCmp } from "./user";

export type RecipeExtractTaskCmpVM = {
  id?: string;
  createdAt?: string;
  updatedAt?: string;

  status?: RecipeExtractTaskStatusEnum;
  author: AppUserCmp;

  error?: RecipeExtractorErrorEnum;
};

export enum RecipeExtractTaskStatusEnum {
  UNKNOWN = "unknown",
  FAILED = "failed",
  REQUIRED = "required",
  COMPLETED = "completed",
}

export const RecipeExtractTaskStatusLabel: Record<
  RecipeExtractTaskStatusEnum,
  string
> = {
  [RecipeExtractTaskStatusEnum.UNKNOWN]: "-",
  [RecipeExtractTaskStatusEnum.FAILED]: "Fallita",
  [RecipeExtractTaskStatusEnum.REQUIRED]: "Richiesta",
  [RecipeExtractTaskStatusEnum.COMPLETED]: "Completata",
};

export enum RecipeExtractorErrorEnum {
  INVALID_ERROR = "invalid_error",
  SOURCE_NOT_RECIPE = "source_not_recipe",
  VALIDATION_ERROR = "validation_error",
  OPENAI_API_ERROR = "openai_api_error",
  OPENAI_RATE_LIMIT = "openai_rate_limit",
  OPENAI_AUTH_ERROR = "openai_auth_error",
  OPENAI_SERVICE_UNAVAILABLE = "openai_service_unavailable",
  GOOGLE_API_ERROR = "google_api_error",
  GOOGLE_FORBIDDEN = "google_forbidden",
  GOOGLE_NOT_FOUND = "google_not_found",
  GOOGLE_INVALID_ARGUMENT = "google_invalid_argument",
  LANGCHAIN_OUTPUT_PARSER_ERROR = "langchain_output_parser_error",
  LANGCHAIN_VALUE_ERROR = "langchain_value_error",
  INSTALOADER_BAD_CREDENTIALS = "instaloader_bad_credentials",
  INSTALOADER_2FA_REQUIRED = "instaloader_2fa_required",
  INSTALOADER_CONNECTION_ERROR = "instaloader_connection_error",
  BS4_FEATURE_NOT_FOUND = "bs4_feature_not_found",
  LANGDETECT_ERROR = "langdetect_error",
  APPLICATION_ERROR = "application_error",
}
export const RecipeExtractorErrorLabel: Record<
  RecipeExtractorErrorEnum,
  string
> = {
  [RecipeExtractorErrorEnum.INVALID_ERROR]: "invalid_error",
  [RecipeExtractorErrorEnum.SOURCE_NOT_RECIPE]: "source_not_recipe",
  [RecipeExtractorErrorEnum.VALIDATION_ERROR]: "validation_error",
  [RecipeExtractorErrorEnum.OPENAI_API_ERROR]: "openai_api_error",
  [RecipeExtractorErrorEnum.OPENAI_RATE_LIMIT]: "openai_rate_limit",
  [RecipeExtractorErrorEnum.OPENAI_AUTH_ERROR]: "openai_auth_error",
  [RecipeExtractorErrorEnum.OPENAI_SERVICE_UNAVAILABLE]:
    "openai_service_unavailable",
  [RecipeExtractorErrorEnum.GOOGLE_API_ERROR]: "google_api_error",
  [RecipeExtractorErrorEnum.GOOGLE_FORBIDDEN]: "google_forbidden",
  [RecipeExtractorErrorEnum.GOOGLE_NOT_FOUND]: "google_not_found",
  [RecipeExtractorErrorEnum.GOOGLE_INVALID_ARGUMENT]: "google_invalid_argument",
  [RecipeExtractorErrorEnum.LANGCHAIN_OUTPUT_PARSER_ERROR]:
    "langchain_output_parser_error",
  [RecipeExtractorErrorEnum.LANGCHAIN_VALUE_ERROR]: "langchain_value_error",
  [RecipeExtractorErrorEnum.INSTALOADER_BAD_CREDENTIALS]:
    "instaloader_bad_credentials",
  [RecipeExtractorErrorEnum.INSTALOADER_2FA_REQUIRED]:
    "instaloader_2fa_required",
  [RecipeExtractorErrorEnum.INSTALOADER_CONNECTION_ERROR]:
    "instaloader_connection_error",
  [RecipeExtractorErrorEnum.BS4_FEATURE_NOT_FOUND]: "bs4_feature_not_found",
  [RecipeExtractorErrorEnum.LANGDETECT_ERROR]: "langdetect_error",
  [RecipeExtractorErrorEnum.APPLICATION_ERROR]: "application_error",
};

export type RecipeExtractTaskVM = RecipeExtractTaskCmpVM & {
  data?: RecipeCmpType;
};
