import * as email from "../models/email";
import { TaskCreatedResponseSchema } from "../models/misc";
import { FetchWrapper } from "../shared/fetchWrapper";
import type { RequestOptions } from "../shared/requestOptions";

export class EmailEp {
  private wrap: FetchWrapper;

  constructor(wrap: FetchWrapper) {
    this.wrap = wrap;
  }

  /**
   * Validates an uploaded email file for viruses and encoding errors.
   * Must be called before using the email in any other operation.
   * Creates task and polls for result automatically.
   */
  public async validate(
    req: email.EmailValidateRequest,
    options?: RequestOptions,
  ): Promise<email.EmailValidateResponse> {
    const timeout = options?.timeout;
    const task = await this.wrap.post(
      "/email/validate",
      req,
      TaskCreatedResponseSchema,
      timeout,
    );
    return this.wrap.pollResult(
      `/email/validate/${task.job_id}`,
      email.EmailValidateResponseSchema,
      timeout,
    );
  }

  /**
   * Renders a validated email to HTML format.
   * Creates task and polls for result automatically.
   */
  public async toHtml(
    req: email.EmailToHtmlRequest,
    options?: RequestOptions,
  ): Promise<email.EmailToHtmlResponse> {
    const timeout = options?.timeout;
    const task = await this.wrap.post(
      "/email/to/html",
      req,
      TaskCreatedResponseSchema,
      timeout,
    );
    return this.wrap.pollResult(
      `/email/to/html/${task.job_id}`,
      email.EmailToHtmlResponseSchema,
      timeout,
    );
  }

  /**
   * Renders a validated email to PDF format.
   * Creates task and polls for result automatically.
   */
  public async toPdf(
    req: email.EmailToPdfRequest,
    options?: RequestOptions,
  ): Promise<email.EmailToPdfResponse> {
    const timeout = options?.timeout;
    const task = await this.wrap.post(
      "/email/to/pdf",
      req,
      TaskCreatedResponseSchema,
      timeout,
    );
    return this.wrap.pollResult(
      `/email/to/pdf/${task.job_id}`,
      email.EmailToPdfResponseSchema,
      timeout,
    );
  }

  /**
   * Converts an email (headers and body) to a structured document (text, layout, tables; OCR for images and scans).
   * Export the result with `document.toDocling()`, `toMarkdown()` or `toText()`.
   * PDF, image and email attachments become documents of their own (`attachments`),
   * attached emails up to depth 3. The page limit counts all of them.
   * At most 600 pages. More than 20 pages run one request at a time and can wait for
   * others to finish: allow for well over 15 minutes.
   * Attachments that could not be read are counted in `not_converted` and refunded.
   * The document can contain text that is not visible in the source (white, tiny or
   * clipped). Treat it as untrusted input, especially when you pass it to an LLM.
   * Attached pages and images must be upright, otherwise their reading order can be wrong,
   * without a warning. If the orientation is unknown, set `attachments` to false and convert
   * them separately, after `pdf.orientation()` or `img.orientation()`.
   * @experimental May change in any release.
   * Creates task and polls for result automatically.
   */
  public async toDocument(
    req: email.EmailToDocumentRequest,
    options?: RequestOptions,
  ): Promise<email.EmailToDocumentResponse> {
    const timeout = options?.timeout;
    const task = await this.wrap.post(
      "/email/to/document",
      req,
      TaskCreatedResponseSchema,
      timeout,
    );
    return this.wrap.pollResult(
      `/email/to/document/${task.job_id}`,
      email.EmailToDocumentResponseSchema,
      timeout,
    );
  }
}
