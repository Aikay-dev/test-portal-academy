/**
 * Testimonials.
 *
 * Genuine feedback from the Academy's marketing material and reviews
 * supplied by the client. Only include a rating when one was provided.
 */

export type Testimonial = {
  quote: string;
  author: string;
  relation: string;
  rating?: 1 | 2 | 3 | 4 | 5;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Test-Portal has helped me understand difficult topics and improve my grades with confidence.",
    author: "Year 11 Student",
    relation: "GCSE Mathematics & Science",
    rating: 5,
  },
  {
    quote:
      "Hi sir, I ended up with a grade 6 for maths and a couple marks away from a 7 which is a huge improvement from last year when I was getting grade 3s. Thank you so much for your help I couldn’t have done it without your aid!😁",
    author: "Olivia",
    relation: "GCSE Mathematics student",
  },
  {
    quote:
      "Hello Sir, thank you so much for the check in. I managed to get a 7 in Maths, however I was 3 marks away from an 8 so my teachers are going to get my papers remarked to see if there is a chance in getting my grade bumped up.\n\nI want to thank you for all the help that you have offered and I really appreciate everything you have done for me.",
    author: "Klaudia",
    relation: "GCSE Mathematics student",
  },
];

/** Headline results shown alongside the testimonials. */
export const results = [
  { value: "95%", label: "GCSE Pass Rate", detail: "Across all subjects taught" },
  { value: "4.9/5", label: "Parent Rating", detail: "From families we have taught" },
  { value: "300+", label: "Students Taught", detail: "Year 7 through to A-Level" },
];
