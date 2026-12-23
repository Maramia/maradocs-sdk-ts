import * as pdf from "../models/pdf";
import { TaskCreatedResponseSchema } from "../models/misc";
import { FetchWrapper } from "../shared/fetchWrapper";
import type { RequestOptions } from "../shared/requestOptions";

export class PdfEp {
  private wrap: FetchWrapper;

  constructor(wrap: FetchWrapper) {
    this.wrap = wrap;
  }

  /**
   * Validates an uploaded PDF file for viruses and encoding errors.
   * Must be called before using the PDF in any other operation.
   * Creates task and polls for result automatically.
   */
  public async validate(
    req: pdf.PdfValidateRequest,
    options?: RequestOptions,
  ): Promise<pdf.PdfValidateResponse> {
    const timeout = options?.timeout;
    const task = await this.wrap.post(
      "/pdf/validate",
      req,
      TaskCreatedResponseSchema,
      timeout,
    );
    return this.wrap.pollResult(
      `/pdf/validate/${task.job_id}`,
      pdf.PdfValidateResponseSchema,
      timeout,
    );
  }

  /**
   * Composes a new PDF from one or more existing PDFs.
   * This allows merging/splitting PDFs by selecting specific pages.
   * Creates task and polls for result automatically.
   */
  public async compose(
    req: pdf.PdfComposeRequest,
    options?: RequestOptions,
  ): Promise<pdf.PdfComposeResponse> {
    const timeout = options?.timeout;
    const task = await this.wrap.post(
      "/pdf/compose",
      req,
      TaskCreatedResponseSchema,
      timeout,
    );
    return this.wrap.pollResult(
      `/pdf/compose/${task.job_id}`,
      pdf.PdfComposeResponseSchema,
      timeout,
    );
  }

  /**
   * Optimizes a PDF to reduce file size and improve loading speed.
   * Creates task and polls for result automatically.
   */
  public async optimize(
    req: pdf.PdfOptimizeRequest,
    options?: RequestOptions,
  ): Promise<pdf.PdfOptimizeResponse> {
    const timeout = options?.timeout;
    const task = await this.wrap.post(
      "/pdf/optimize",
      req,
      TaskCreatedResponseSchema,
      timeout,
    );
    return this.wrap.pollResult(
      `/pdf/optimize/${task.job_id}`,
      pdf.PdfOptimizeResponseSchema,
      timeout,
    );
  }

  /**
   * Rotates specific pages of a PDF by a given angle.
   * The angle must be one of: 0°, 90°, 180°, or 270°.
   * Creates task and polls for result automatically.
   */
  public async rotate(
    req: pdf.PdfRotateRequest,
    options?: RequestOptions,
  ): Promise<pdf.PdfRotateResponse> {
    const timeout = options?.timeout;
    const task = await this.wrap.post(
      "/pdf/rotate",
      req,
      TaskCreatedResponseSchema,
      timeout,
    );
    return this.wrap.pollResult(
      `/pdf/rotate/${task.job_id}`,
      pdf.PdfRotateResponseSchema,
      timeout,
    );
  }

  /**
   * Renders one or more pages of a PDF to images.
   * To create thumbnails of PDFs use:  toImg -> thumbnail -> toJpeg.
   * Creates task and polls for result automatically.
   */
  public async toImg(
    req: pdf.PdfToImgRequest,
    options?: RequestOptions,
  ): Promise<pdf.PdfToImgResponse> {
    const timeout = options?.timeout;
    const task = await this.wrap.post(
      "/pdf/to/img",
      req,
      TaskCreatedResponseSchema,
      timeout,
    );
    return this.wrap.pollResult(
      `/pdf/to/img/${task.job_id}`,
      pdf.PdfToImgResponseSchema,
      timeout,
    );
  }

  /**
   * Determines PDF orientation based on depicted text.
   * Returns rotated PDF and orientation angles for each page.
   * Set rotate_non_document_pages to also upright pages that are not documents
   * (for example photos) from scene content, in 90° steps.
   * Creates task and polls for result automatically.
   */
  public async orientation(
    req: pdf.PdfOrientationRequest,
    options?: RequestOptions,
  ): Promise<pdf.PdfOrientationResponse> {
    const timeout = options?.timeout;
    const task = await this.wrap.post(
      "/pdf/orientation",
      req,
      TaskCreatedResponseSchema,
      timeout,
    );
    return this.wrap.pollResult(
      `/pdf/orientation/${task.job_id}`,
      pdf.PdfOrientationResponseSchema,
      timeout,
    );
  }

  /**
   * Performs OCR on a PDF and creates a searchable PDF with text layer.
   * Creates task and polls for result automatically.
   */
  public async ocrToPdf(
    req: pdf.PdfOcrToPdfRequest,
    options?: RequestOptions,
  ): Promise<pdf.PdfOcrToPdfResponse> {
    const timeout = options?.timeout;
    const task = await this.wrap.post(
      "/pdf/ocr/pdf",
      req,
      TaskCreatedResponseSchema,
      timeout,
    );
    return this.wrap.pollResult(
      `/pdf/ocr/pdf/${task.job_id}`,
      pdf.PdfOcrToPdfResponseSchema,
      timeout,
    );
  }

  /**
   * Converts a PDF to a structured document (text, layout, tables; OCR for images and scans).
   * Export the result with `document.toDocling()`, `toMarkdown()` or `toText()`.
   * At most 600 pages. More than 20 pages run one request at a time and can wait for
   * others to finish: allow for well over 15 minutes.
   * The document can contain text that is not visible in the source (white, tiny or
   * clipped). Treat it as untrusted input, especially when you pass it to an LLM.
   * Pages must be upright, otherwise the reading order can be wrong, without a warning. If
   * the orientation is unknown, call `pdf.orientation()` first and convert the
   * `rotated_pdf_handle` it returns.
   * @experimental May change in any release.
   * Creates task and polls for result automatically.
   */
  public async toDocument(
    req: pdf.PdfToDocumentRequest,
    options?: RequestOptions,
  ): Promise<pdf.PdfToDocumentResponse> {
    const timeout = options?.timeout;
    const task = await this.wrap.post(
      "/pdf/to/document",
      req,
      TaskCreatedResponseSchema,
      timeout,
    );
    return this.wrap.pollResult(
      `/pdf/to/document/${task.job_id}`,
      pdf.PdfToDocumentResponseSchema,
      timeout,
    );
  }
}
