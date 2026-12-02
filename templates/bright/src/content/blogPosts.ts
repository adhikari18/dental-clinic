import { BlogArticleData } from "./types";
import { howOftenShouldYouVisitTheDentistPost } from "./blog/how-often-should-you-visit-the-dentist";
import { dentalCrownVsDentalFillingPost } from "./blog/dental-crown-vs-dental-filling";
import { whatToExpectDuringYourFirstDentalVisitPost } from "./blog/what-to-expect-during-your-first-dental-visit";
import { whatToDoDuringADentalEmergencyPost } from "./blog/what-to-do-during-a-dental-emergency";
import { dentalImplantsVsBridgesPost } from "./blog/dental-implants-vs-bridges";
import { howToChooseAFamilyDentistPost } from "./blog/how-to-choose-a-family-dentist";
import { commonCausesOfToothSensitivityPost } from "./blog/common-causes-of-tooth-sensitivity";
import { teethWhiteningProfessionalVsAtHomeOptionsPost } from "./blog/teeth-whitening-professional-vs-at-home-options";

export const blogArticles: BlogArticleData[] = [
  howOftenShouldYouVisitTheDentistPost,
  dentalCrownVsDentalFillingPost,
  whatToExpectDuringYourFirstDentalVisitPost,
  whatToDoDuringADentalEmergencyPost,
  dentalImplantsVsBridgesPost,
  howToChooseAFamilyDentistPost,
  commonCausesOfToothSensitivityPost,
  teethWhiteningProfessionalVsAtHomeOptionsPost,
];

export function getBlogArticleBySlug(slug: string): BlogArticleData | undefined {
  return blogArticles.find((article) => article.slug === slug);
}

export function getRelatedBlogArticles(slugs: string[]): BlogArticleData[] {
  return slugs
    .map((slug) => getBlogArticleBySlug(slug))
    .filter((a): a is BlogArticleData => Boolean(a));
}
