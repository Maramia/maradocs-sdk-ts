/**
 * Structured documents: conversion options and the exports of a DocumentHandle.
 * Conversions are `pdf.toDocument()`, `img.toDocument()` and `email.toDocument()`.
 * @module document
 */
import { z } from "zod/v4";
import {
  DoclingHandleSchema,
  DocumentHandleSchema,
  MarkdownHandleSchema,
  Str255Schema,
  TextHandleSchema,
} from "./misc";

/** Conversions up to this many pages run on the normal queue */
export const DOCUMENT_MAX_PAGES = 20;
/** Conversions up to this many pages run on the huge queue; larger ones are rejected */
export const DOCUMENT_MAX_PAGES_HUGE = 600;

/**
 * - `auto`: use the text layer of a PDF and OCR its images; scans and images are OCRed fully
 * - `force`: OCR every page and ignore the text layer
 * - `off`: text layer only, no OCR
 */
export const DocumentOcrModeSchema = z
  .enum(["auto", "force", "off"])
  .describe("OCR mode of a conversion");
export type DocumentOcrMode = z.infer<typeof DocumentOcrModeSchema>;

/**
 * Options for converting a source to a structured document
 */
export const DocumentConversionOptionsSchema = z
  .object({
    ocr: DocumentOcrModeSchema.default("auto").describe(
      "`auto` uses the text layer and OCRs images and scanned pages, `force` OCRs every page and ignores the text layer, `off` reads the text layer only.",
    ),
  })
  .describe("Document conversion options");
export type DocumentConversionOptions = z.input<
  typeof DocumentConversionOptionsSchema
>;

/** The API may add kinds, so unknown values are accepted */
export type DocumentWarningKind =
  | "ocr_rejected"
  | "partial_conversion"
  | (string & {});
export const DocumentWarningKindSchema: z.ZodType<DocumentWarningKind> =
  z.string();

/**
 * A part of the source that could not be converted. The document is still returned.
 */
export const DocumentWarningSchema = z
  .object({
    page: z
      .number()
      .int()
      .positive()
      .nullish()
      .describe("Page number (1-based), if the warning belongs to a page"),
    kind: DocumentWarningKindSchema.describe(
      "`ocr_rejected`: an image was rejected by the OCR engine and has no text. `partial_conversion`: a part of the source could not be converted.",
    ),
    message: Str255Schema.describe("Description of the warning"),
  })
  .describe("Document conversion warning");
export type DocumentWarning = z.infer<typeof DocumentWarningSchema>;

/**
 * Common fields of a conversion to a structured document
 */
export const DocumentConversionResponseFields = {
  document_handle: DocumentHandleSchema.describe(
    "Handle to the structured document",
  ),
  warnings: z
    .array(DocumentWarningSchema)
    .default([])
    .describe("Parts of the source that could not be converted"),
};

/** Why an email attachment was not converted. The API may add reasons, so unknown values are accepted */
export type SkippedReason =
  | "unsupported"
  | "invalid"
  | "max_depth"
  | (string & {});
export const SkippedReasonSchema: z.ZodType<SkippedReason> = z.string();

// ============================================================================
// Exports
// ============================================================================

/**
 * Request to export a structured document as Docling JSON
 */
export const DocumentToDoclingRequestSchema = z
  .object({
    document_handle: DocumentHandleSchema.describe(
      "Handle to the structured document",
    ),
  })
  .describe("Document to Docling request");
export type DocumentToDoclingRequest = z.infer<
  typeof DocumentToDoclingRequestSchema
>;

/**
 * Response containing the Docling JSON (DoclingDocument)
 */
export const DocumentToDoclingResponseSchema = z
  .object({
    docling_handle: DoclingHandleSchema.describe(
      "Handle to the Docling JSON file",
    ),
  })
  .describe("Document to Docling response");
export type DocumentToDoclingResponse = z.infer<
  typeof DocumentToDoclingResponseSchema
>;

/**
 * Request to export a structured document as Markdown
 */
export const DocumentToMarkdownRequestSchema = z
  .object({
    document_handle: DocumentHandleSchema.describe(
      "Handle to the structured document",
    ),
  })
  .describe("Document to Markdown request");
export type DocumentToMarkdownRequest = z.infer<
  typeof DocumentToMarkdownRequestSchema
>;

/**
 * Response containing the Markdown export
 */
export const DocumentToMarkdownResponseSchema = z
  .object({
    markdown_handle: MarkdownHandleSchema.describe(
      "Handle to the Markdown file (UTF-8)",
    ),
  })
  .describe("Document to Markdown response");
export type DocumentToMarkdownResponse = z.infer<
  typeof DocumentToMarkdownResponseSchema
>;

/**
 * Request to export a structured document as plain text
 */
export const DocumentToTextRequestSchema = z
  .object({
    document_handle: DocumentHandleSchema.describe(
      "Handle to the structured document",
    ),
  })
  .describe("Document to text request");
export type DocumentToTextRequest = z.infer<typeof DocumentToTextRequestSchema>;

/**
 * Response containing the plain text export
 */
export const DocumentToTextResponseSchema = z
  .object({
    text_handle: TextHandleSchema.describe("Handle to the text file (UTF-8)"),
  })
  .describe("Document to text response");
export type DocumentToTextResponse = z.infer<
  typeof DocumentToTextResponseSchema
>;
