import EducationPage from '../components/EducationPage';

// UK / international variant (default). US visitors are rewritten to /education/us
// by middleware.ts; the in-page switcher lets anyone override the geo guess.
export default function Education() {
  return <EducationPage region="uk" />;
}
