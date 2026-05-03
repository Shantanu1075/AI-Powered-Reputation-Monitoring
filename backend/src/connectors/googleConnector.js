import axios from "axios";
import crypto from "crypto";
import { BaseConnector } from "./baseConnector.js";

const SERPAPI_URL = "https://serpapi.com/search.json";

export class GoogleConnector extends BaseConnector {
  constructor(apiKey) {
    super("google");
    this.apiKey = apiKey;
  }

  async fetchReviews({ businessName, location, maxReviews = 100, sortBy = "relevance" }) {
    if (!this.apiKey) {
      throw new Error("SERPAPI_API_KEY is required for Google Reviews connector");
    }

    try {
      // Try multiple query strategies with fallbacks
      const queries = [
        `${businessName} in ${location}`,  // Full query: "Starbucks Lulu Mall in Lucknow"
        `${businessName} ${location}`,     // Without "in": "Starbucks Lulu Mall Lucknow"
        `${businessName.split(" ")[0]} ${location}` // Just brand and city: "Starbucks Lucknow"
      ];

      let places = [];
      let selectedQuery = null;

      // Try each query strategy until we get results
      for (const query of queries) {
        const searchParams = {
          engine: "google_maps",
          q: query,
          hl: "en",
          type: "search",
          api_key: this.apiKey
        };

        const searchResponse = await axios.get(SERPAPI_URL, { params: searchParams });
        places = searchResponse.data.local_results || [];
        console.log(`Google search for "${query}": found ${places.length} places`);
        
        if (places.length > 0) {
          selectedQuery = query;
          console.log('First place:', places[0].title, places[0].address);
          break; // Found results, use this query
        }
      }

      if (places.length === 0) {
        console.warn(`No Google Maps results found for any query variation of "${businessName}" in "${location}"`);
        return [];
      }

      // Step 2: Validate and select the best matching business
      const validPlace = this.validateBusinessMatch(places[0], businessName, location);
      if (!validPlace) {
        console.warn(`No valid business match found for "${businessName}" in "${location}"`);
        return [];
      }

      const placeId = validPlace.place_id;
      if (!placeId) {
        console.warn("No place_id found for the matched business");
        return [];
      }

      // Step 3: Fetch reviews using place_id with pagination
      const allReviews = [];
      let nextPageUrl = null;
      let pageCount = 0;
      const maxPages = Math.ceil(maxReviews / 20); // Assume ~20 reviews per page

      // Initial review request
      const initialParams = {
        engine: "google_maps_reviews",
        place_id: placeId,
        hl: "en",
        api_key: this.apiKey
      };

      console.log(`📍 Fetching reviews for place_id: ${placeId}`);
      let reviewResponse = await axios.get(SERPAPI_URL, { params: initialParams });
      console.log(`📊 SerpAPI Response:`, {
        status: reviewResponse.status,
        hasReviews: !!reviewResponse.data.reviews,
        reviewCount: reviewResponse.data.reviews?.length || 0,
        hasPagination: !!reviewResponse.data.serpapi_pagination,
        paginationKeys: Object.keys(reviewResponse.data.serpapi_pagination || {})
      });

      let reviews = reviewResponse.data.reviews || [];
      console.log(`Fetched ${reviews.length} reviews for place_id ${placeId} (page 1)`);
      allReviews.push(...reviews);
      nextPageUrl = reviewResponse.data.serpapi_pagination?.next;
      pageCount = 1;

      // Pagination loop: fetch additional pages if available
      while (nextPageUrl && allReviews.length < maxReviews && pageCount < maxPages) {
        try {
          console.log(`Fetching next page (${pageCount + 1})... Current count: ${allReviews.length}`);
          reviewResponse = await axios.get(nextPageUrl, { params: { api_key: this.apiKey } });
          reviews = reviewResponse.data.reviews || [];
          
          if (reviews.length === 0) {
            console.log("No more reviews on next page, stopping pagination");
            break;
          }

          allReviews.push(...reviews);
          console.log(`Fetched ${reviews.length} reviews (total: ${allReviews.length})`);
          
          nextPageUrl = reviewResponse.data.serpapi_pagination?.next;
          pageCount += 1;

          if (!nextPageUrl) {
            console.log("No more pages available, stopping pagination");
            break;
          }
        } catch (paginationError) {
          console.warn(`Pagination error on page ${pageCount + 1}, stopping pagination:`, paginationError.message);
          break;
        }
      }

      // Cap at maxReviews
      const finalReviews = allReviews.slice(0, maxReviews);
      console.log(`Collected ${finalReviews.length} reviews total (max requested: ${maxReviews})`);

      // Step 4: Normalize reviews
      return finalReviews.map(review => this.normalizeGoogleReview(review));

    } catch (error) {
      console.error("Google Connector error:", error.message);
      
      // Better error handling for specific SerpAPI errors
      if (error.response?.status === 429) {
        throw new Error("SerpAPI rate limit reached. Please wait before retrying.");
      }
      if (error.response?.status === 401) {
        throw new Error("Invalid SERPAPI_API_KEY. Please check your .env file.");
      }
      
      throw new Error(`Failed to fetch Google reviews: ${error.message}`);
    }
  }

  validateBusinessMatch(place, businessName, location) {
    const title = (place.title || "").toLowerCase();
    const address = (place.address || "").toLowerCase();
    
    // Extract primary brand name (first word, usually the actual business brand)
    const primaryBrand = businessName.split(" ")[0].toLowerCase();
    const locationLower = location.toLowerCase();

    // Check if title contains primary brand name
    const hasPrimaryBrand = title.includes(primaryBrand);
    
    // For location matching: try original + common alternate spellings/abbreviations
    const locationVariants = [
      locationLower,
      locationLower.replace("bangalore", "bengaluru"),
      locationLower.replace("bengaluru", "bangalore"),
      locationLower.replace("delhi", "new delhi"),
      locationLower.replace("new delhi", "delhi"),
    ].filter(v => v); // Remove duplicates

    const combinedText = title + " " + address;
    const hasAnyLocation = locationVariants.some(variant => 
      combinedText.includes(variant) || 
      variant.split(" ").some(word => combinedText.includes(word))
    );

    console.log(`🔍 Validation for "${businessName}" in "${location}":`, {
      title,
      addressPreview: address.substring(0, 80),
      primaryBrand,
      hasPrimaryBrand,
      locationVariants,
      hasAnyLocation,
      willAccept: hasPrimaryBrand && hasAnyLocation
    });

    // Accept match if it has primary brand and location (don't require exact business name match)
    return (hasPrimaryBrand && hasAnyLocation) ? place : null;
  }

  normalizeGoogleReview(review) {
    // Generate a stable ID from review content if review_id is missing
    const stableId = review.review_id || review.id || 
      crypto.createHash("md5")
        .update(`${review.user?.name || ""}${(review.snippet || "").substring(0, 50)}`)
        .digest("hex");
    
    return this.normalizeReview({
      id: stableId,
      author: review.user?.name || review.author || review.user_name || "Google User",
      rating: review.rating ? parseFloat(review.rating) : null,
      text: review.snippet || review.review_text || review.comment || "",
      url: review.review_link || review.link || null,
      date: review.date || review.time || review.iso_date || new Date().toISOString(),
    });
  }
}
