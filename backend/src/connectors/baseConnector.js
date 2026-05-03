import crypto from "crypto";

export class BaseConnector {
  constructor(source) {
    this.source = source;
  }

  async fetchReviews({ businessName, location }) {
    throw new Error("fetchReviews must be implemented by connector subclasses");
  }

  normalizeReview(raw) {
    const isoDate = this._normalizeDate(raw.date);

    return {
      id: raw.id || `${this.source}-${crypto.randomUUID()}`,
      source: this.source,
      author: raw.author || raw.reviewer || "anonymous",
      rating: raw.rating ?? null,
      text: raw.text || raw.review_text || raw.body || "",
      url: raw.url || raw.link || null,
      date: isoDate,
    };
  }

  _normalizeDate(value) {
    if (!value) {
      return new Date().toISOString();
    }

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return new Date().toISOString();
    }

    return date.toISOString();
  }
}
