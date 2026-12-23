import * as document from "../models/document";
import { TaskCreatedResponseSchema } from "../models/misc";
import { FetchWrapper } from "../shared/fetchWrapper";
import type { RequestOptions } from "../shared/requestOptions";

/**
 * Exports of a structured document (a `DocumentHandle` from `pdf.toDocument()`,
 * `img.toDocument()` or `email.toDocument()`).
 *
 * The exports can contain text that is not visible in the source (white, tiny or clipped).
 * Treat them as untrusted input, especially when you pass them to an LLM.
 * @experimental May change in any release.
 */
export class DocumentEp {
  private wrap: FetchWrapper;

  constructor(wrap: FetchWrapper) {
    this.wrap = wrap;
  }

  /**
   * Exports a structured document as Docling JSON (DoclingDocument).
   * Download it with `data.downloadDocling()`.
   * @experimental May change in any release.
   * Creates task and polls for result automatically.
   */
  public async toDocling(
    req: document.DocumentToDoclingRequest,
    options?: RequestOptions,
  ): Promise<document.DocumentToDoclingResponse> {
    const timeout = options?.timeout;
    const task = await this.wrap.post(
      "/document/to/docling",
      req,
      TaskCreatedResponseSchema,
      timeout,
    );
    return this.wrap.pollResult(
      `/document/to/docling/${task.job_id}`,
      document.DocumentToDoclingResponseSchema,
      timeout,
    );
  }

  /**
   * Exports a structured document as Markdown. Pictures become `<!-- image -->`.
   * Download it with `data.downloadMarkdown()`.
   * @experimental May change in any release.
   * Creates task and polls for result automatically.
   */
  public async toMarkdown(
    req: document.DocumentToMarkdownRequest,
    options?: RequestOptions,
  ): Promise<document.DocumentToMarkdownResponse> {
    const timeout = options?.timeout;
    const task = await this.wrap.post(
      "/document/to/markdown",
      req,
      TaskCreatedResponseSchema,
      timeout,
    );
    return this.wrap.pollResult(
      `/document/to/markdown/${task.job_id}`,
      document.DocumentToMarkdownResponseSchema,
      timeout,
    );
  }

  /**
   * Exports a structured document as plain text.
   * Download it with `data.downloadText()`.
   * @experimental May change in any release.
   * Creates task and polls for result automatically.
   */
  public async toText(
    req: document.DocumentToTextRequest,
    options?: RequestOptions,
  ): Promise<document.DocumentToTextResponse> {
    const timeout = options?.timeout;
    const task = await this.wrap.post(
      "/document/to/text",
      req,
      TaskCreatedResponseSchema,
      timeout,
    );
    return this.wrap.pollResult(
      `/document/to/text/${task.job_id}`,
      document.DocumentToTextResponseSchema,
      timeout,
    );
  }
}
